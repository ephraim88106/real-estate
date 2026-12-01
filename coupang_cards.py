#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
coupang_cards.py — 전월세·입주 실무 12편 + /lease/ 허브 사이드바에 쿠팡 파트너스 카드 주입

    python3 coupang_cards.py            # 카드 주입/갱신 (멱등)
    python3 coupang_cards.py --check    # 주입하지 않고 현황만 (미적용 있으면 종료코드 1)
    python3 coupang_cards.py --dry-run  # 바뀔 파일만 보여주고 쓰지 않음
    python3 coupang_cards.py --list     # 대상·상품 배정표 출력

규칙
----
- 대상은 아래 ASSIGN / HUB 에 적힌 파일만. 다른 기사·홈·허브·noindex 글은 건드리지 않는다.
- 카드는 `<!-- COUPANG-CARD:BEGIN key=... -->` ~ `<!-- COUPANG-CARD:END -->` 마커로 감싼다.
  재실행하면 기존 블록을 지우고 같은 자리에 다시 넣으므로 결과가 항상 같다(멱등).
- 삽입 위치: 기사 = 사이드바 '관련 기사' 카드 바로 다음 / 허브 = '다른 분야' 블록 앞.
- 가격은 표기하지 않는다(변동 오표기 방지). 로켓배송 표기 + 대가성 고지 1줄만 넣는다.
- 대가성 고지(공정위) 문구는 DISCLOSURE 상수를 그대로 쓴다. 지우면 안 된다.

새 전월세·입주 글을 발행할 때
------------------------------
아래 ASSIGN 에 "파일명": "상품키" 한 줄을 추가하고 이 스크립트를 다시 돌리면 된다.
publish.py 가 발행 때마다 이 스크립트를 자동 실행하므로, ASSIGN 에 없는 새 글은
그대로 두고(카드 없음) 기존 카드의 위치·표기만 점검한다.
"""

import json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PRODUCTS = os.path.join(ROOT, "coupang-products.json")

DISCLOSURE = "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
CAPTION = "쿠팡 파트너스 · 로켓배송"

# ── 배정표 (2026-12-01 확정) ──────────────────────────────────────────────
# 기사 주제 → 상품: 계약·이사 준비(move_box·bubble), 거주·정리(storage),
# 청소(clean), 습기·결로(dehumid), 겨울 방한(wind) 순으로 가장 가까운 것을 붙였다.
ASSIGN = {
    # 전세권·확정일자 → 이사 준비
    "article_20260816_1_jeonse-right-vs-fixed-date_v2.html": "move_box",
    # 전세가율·깡통전세 → 이사 준비(포장)
    "article_20260831_1_jeonse-ratio_v2.html": "bubble",
    # 확정일자·전입신고 → 이사 직후 청소
    "article_20260906_1_confirmed-date_v2.html": "clean",
    # 계약갱신청구권 → 계속 사는 집 정리
    "article_20260929_1_renewal_right_v2.html": "storage",
    # 소액임차인 최우선변제 → 임차인 살림(습기)
    "article_20261002_1_priority-repayment_v2.html": "dehumid",
    # 장기수선충당금 → 청소·유지
    "article_20261004_1_long_term_repair_fund_v2.html": "clean",
    # 묵시적 갱신 → 갱신·이사 준비(포장)
    "article_20261011_1_implied-renewal_v2.html": "bubble",
    # 임대차 계약 신고 → 서류·살림 정리
    "article_20261012_1_lease-report_v2.html": "storage",
    # 임차권등기명령 → 이사박스
    "article_20261025_1_tenancy-registration-order_v2.html": "move_box",
    # 전월세 전환율 → 월세 살림(습기)
    "article_20261101_1_conversion-rate_v2.html": "dehumid",
    # 전세보증금반환보증 → 퇴거·겨울
    "article_20261103_1_jeonse-return-guarantee_v2.html": "wind",
    # 입주지정기간 → 입주(문풍지)
    "article_20261104_1_move-in-period_v2.html": "wind",
}

HUB = {
    "lease/index.html": "move_box",
}

BEGIN_RE = re.compile(r"[ \t]*<!-- COUPANG-CARD:BEGIN[^>]*?-->\n?.*?<!-- COUPANG-CARD:END -->\n?", re.S)
HEADING_RE = re.compile(
    r"<(h[2-4])[^>]*>[^<]*관련\s*기사[^<]*</\1>"
    r"|<div class=\"widget-title\"[^>]*>[^<]*관련\s*기사[^<]*</div>"
)
CARD_OPEN_RE = re.compile(r"<div\s+class=\"(sidebar-card|widget|sidebar-box)\"[^>]*>")
DIV_TOK_RE = re.compile(r"<div\b[^>]*>|</div>")


def load_products():
    with open(PRODUCTS, encoding="utf-8") as f:
        data = json.load(f)
    return {k: v for k, v in data.items() if isinstance(v, dict)}


def esc(t):
    return (t.replace("&", "&amp;").replace("<", "&lt;")
             .replace(">", "&gt;").replace('"', "&quot;"))


def link_url(p, key):
    url = p["url"]
    if "subid=" not in url:
        url += "&subid=realestate-" + key
    return url


def article_card(p, key, cls, indent):
    url, img, name, reason = link_url(p, key), p["img"], p["name"], p["reason"]
    i = indent
    return (
        f'{i}<!-- COUPANG-CARD:BEGIN key={key} scope=article -->\n'
        f'{i}<div class="{cls} coupang-partners-card" style="padding:18px;">\n'
        f'{i}  <p style="font-size:10.5px;letter-spacing:.08em;color:#9a9a9a;font-weight:600;margin:0 0 12px;">{CAPTION}</p>\n'
        f'{i}  <a href="{esc(url)}" target="_blank" rel="nofollow sponsored noopener" style="display:block;text-decoration:none;color:inherit;">\n'
        f'{i}    <img src="{esc(img)}" alt="{esc(name)}" loading="lazy" style="width:100%;height:auto;border-radius:8px;display:block;margin-bottom:12px;">\n'
        f'{i}    <p style="font-family:\'Noto Serif KR\',serif;font-size:0.95rem;font-weight:700;color:#0D2B55;line-height:1.45;margin:0 0 6px;">{esc(name)}</p>\n'
        f'{i}    <p style="font-size:0.8rem;color:#666;line-height:1.55;margin:0;">{esc(reason)}</p>\n'
        f'{i}  </a>\n'
        f'{i}  <p style="font-size:10.5px;color:#9a9a9a;line-height:1.5;margin:12px 0 0;padding-top:10px;border-top:1px solid #eee;">{DISCLOSURE}</p>\n'
        f'{i}</div>\n'
        f'{i}<!-- COUPANG-CARD:END -->\n'
    )


def hub_card(p, key):
    url, img, name, reason = link_url(p, key), p["img"], p["name"], p["reason"]
    return (
        f'  <!-- COUPANG-CARD:BEGIN key={key} scope=hub -->\n'
        f'  <div class="hub-partners coupang-partners-card" style="margin-top:32px;border:1px solid #e3e8ee;border-radius:12px;padding:18px;background:#fff;">\n'
        f'    <p style="font-size:11px;letter-spacing:.06em;color:#8a97a3;font-weight:600;margin:0 0 12px;">{CAPTION}</p>\n'
        f'    <a href="{esc(url)}" target="_blank" rel="nofollow sponsored noopener" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;text-decoration:none;color:inherit;">\n'
        f'      <img src="{esc(img)}" alt="{esc(name)}" loading="lazy" style="flex:0 0 168px;width:168px;min-width:0;max-width:100%;height:auto;border-radius:8px;display:block;">\n'
        f'      <span style="flex:1 1 220px;min-width:0;">\n'
        f'        <span style="display:block;font-family:\'Noto Serif KR\',serif;font-size:1rem;font-weight:700;color:#12202e;line-height:1.45;margin-bottom:6px;">{esc(name)}</span>\n'
        f'        <span style="display:block;font-size:13px;color:#5b6672;line-height:1.6;">{esc(reason)}</span>\n'
        f'      </span>\n'
        f'    </a>\n'
        f'    <p style="font-size:11px;color:#8a97a3;line-height:1.5;margin:14px 0 0;padding-top:10px;border-top:1px solid #e3e8ee;">{DISCLOSURE}</p>\n'
        f'  </div>\n'
        f'  <!-- COUPANG-CARD:END -->\n'
    )


def strip_block(s):
    return BEGIN_RE.sub("", s)


def find_related_card(s):
    """'관련 기사' 제목을 감싸는 사이드바 카드의 (시작, 끝) 인덱스를 찾는다."""
    for h in HEADING_RE.finditer(s):
        starts = [m for m in CARD_OPEN_RE.finditer(s) if m.start() < h.start()]
        if not starts:
            continue
        m = starts[-1]
        if "</div>" in s[m.start():h.start()]:
            continue  # 제목이 그 카드 안에 바로 들어 있지 않다
        # 카드 시작부터 div 중첩을 세어 닫는 위치를 찾는다
        depth = 0
        end = None
        for t in DIV_TOK_RE.finditer(s, m.start()):
            depth += -1 if t.group(0) == "</div>" else 1
            if depth == 0:
                end = t.end()
                break
        if end and s.find("</aside>", h.end()) > end:
            return m.start(), m.end(), end
    return None


def apply_article(path, key, products):
    full = os.path.join(ROOT, path)
    s = open(full, encoding="utf-8").read()
    orig = s
    s = strip_block(s)
    found = find_related_card(s)
    if not found:
        return None, "‘관련 기사’ 사이드바 카드를 찾지 못함"
    cstart, copen_end, cend = found
    cls = CARD_OPEN_RE.match(s, cstart).group(1)
    line_start = s.rfind("\n", 0, cstart) + 1
    indent = s[line_start:cstart]
    block = article_card(products[key], key, cls, indent)
    # '관련 기사' 카드가 닫히는 줄 다음에 바로 넣는다 (재실행해도 같은 자리·같은 결과)
    pos = cend + 1 if s[cend:cend + 1] == "\n" else cend
    s = s[:pos] + block + s[pos:]
    if s != orig:
        open(full, "w", encoding="utf-8").write(s)
    return (s != orig), "ok"


def apply_hub(path, key, products):
    full = os.path.join(ROOT, path)
    s = open(full, encoding="utf-8").read()
    orig = s
    s = strip_block(s)
    anchor = '<div class="hub-other">'
    if anchor not in s:
        return None, "'다른 분야'(hub-other) 블록을 찾지 못함"
    idx = s.index(anchor)
    idx = s.rfind("\n", 0, idx) + 1  # 줄 머리에 맞춰 넣는다(재실행해도 같은 결과)
    s = s[:idx] + hub_card(products[key], key) + s[idx:]
    if s != orig:
        open(full, "w", encoding="utf-8").write(s)
    return (s != orig), "ok"


def card_block(s):
    m = BEGIN_RE.search(s)
    return m.group(0) if m else ""


def verify(path, key):
    s = open(os.path.join(ROOT, path), encoding="utf-8").read()
    p = []
    nb = len(re.findall(r"<!-- COUPANG-CARD:BEGIN", s))
    ne = len(re.findall(r"<!-- COUPANG-CARD:END -->", s))
    if nb != 1:
        p.append(f"BEGIN 마커 {nb}개")
    if ne != 1:
        p.append(f"END 마커 {ne}개")
    blk = card_block(s)
    if not blk:
        return p
    if f"key={key}" not in blk:
        p.append(f"상품키 {key} 없음")
    if blk.count(DISCLOSURE) != 1:
        p.append(f"대가성 고지 {blk.count(DISCLOSURE)}회")
    if "lptag=AF4166987" not in blk:
        p.append("파트너스 태그 없음")
    if f"subid=realestate-{key}" not in blk:
        p.append("subid 없음")
    if blk.count('rel="nofollow sponsored noopener"') != 1:
        p.append("링크 rel 표기 이상")
    if re.search(r"[\d,]+\s*원(?!립)", blk):
        p.append("가격 표기로 보이는 문자열 있음")
    if blk.count("<div") != blk.count("</div>"):
        p.append(f"div 태그 불균형 {blk.count('<div')}/{blk.count('</div>')}")
    return p


def main(argv):
    mode = argv[1] if len(argv) > 1 else ""
    if mode == "--list":
        for f, k in ASSIGN.items():
            print(f"{f}  ->  {k}")
        for f, k in HUB.items():
            print(f"{f}  ->  {k} (hub)")
        return 0
    if mode not in ("", "--check", "--dry-run", "--verbose"):
        print(__doc__)
        return 2

    products = load_products()
    targets = [(f, k, "article") for f, k in ASSIGN.items()] + \
              [(f, k, "hub") for f, k in HUB.items()]

    # --dry-run: 실제로 쓰되 끝에 원본으로 되돌린다(결과만 확인)
    backup = {}
    if mode == "--dry-run":
        for path, _, _ in targets:
            backup[path] = open(os.path.join(ROOT, path), encoding="utf-8").read()

    changed, missing, broken, errors = [], [], [], []
    for path, key, kind in targets:
        if key not in products:
            errors.append(f"{path}: 상품키 {key} 가 coupang-products.json 에 없음")
            continue
        if mode == "--check":
            pass
        elif kind == "article":
            ch, msg = apply_article(path, key, products)
            if ch is None:
                errors.append(f"{path}: {msg}")
                continue
            if ch:
                changed.append(path)
        else:
            ch, msg = apply_hub(path, key, products)
            if ch is None:
                errors.append(f"{path}: {msg}")
                continue
            if ch:
                changed.append(path)
        problems = verify(path, key)
        s = open(os.path.join(ROOT, path), encoding="utf-8").read()
        if "<!-- COUPANG-CARD:BEGIN" not in s:
            missing.append(path)
        elif problems:
            broken.append((path, problems))
        if mode == "--verbose":
            print(f"{'OK ' if not problems else 'BAD'} {path} key={key}")

    if mode == "--dry-run":
        for path, text in backup.items():
            open(os.path.join(ROOT, path), "w", encoding="utf-8").write(text)

    if errors:
        for e in errors:
            print("[오류] " + e)
        return 1
    if broken:
        for path, pr in broken:
            print(f"[검증 실패] {path}: " + ", ".join(pr))
        return 1
    if mode == "--check":
        if missing:
            print("[미적용] " + ", ".join(missing))
            return 1
        print(f"[OK] 대상 {len(targets)}곳 모두 카드 1개 · 고지 1회 · 태그 정상")
        return 0
    if mode == "--dry-run":
        print(f"[dry-run] 바뀔 파일 {len(changed)}개 (되돌림)")
        for c in changed:
            print("  · " + c)
        return 0
    print(f"카드 주입 완료 — 대상 {len(targets)}곳, 이번에 바뀐 파일 {len(changed)}개")
    for c in changed:
        print("  · " + c)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
