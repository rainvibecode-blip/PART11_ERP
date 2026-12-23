#!/usr/bin/env python3
"""(주)온누리푸드 업무 통합 ERP 스타터 셸 로컬 서버.

주의: 로컬 학습·실습 전용입니다. 외부 공개 배포 시 이 파일을 서버에 올리지 마세요.
"""

from __future__ import annotations

import argparse
from datetime import datetime
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class StarterHandler(SimpleHTTPRequestHandler):
    def do_GET(self) -> None:  # noqa: N802
        path = self.path.split("?", 1)[0]
        if path == "/api/health":
            self._send_json({"ok": True, "mode": "starter-shell"})
            return
        if path == "/api/config":
            cfg_path = ROOT / "config.json"
            if not cfg_path.exists():
                self._send_json({"error": "config.json not found"}, HTTPStatus.NOT_FOUND)
                return
            self._send_json(json.loads(cfg_path.read_text(encoding="utf-8")))
            return
        if path == "/api/refresh":
            now = datetime.now().strftime("%H:%M:%S")
            self._send_json(
                {
                    "ok": True,
                    "refreshedAt": now,
                    "message": f"확인 완료 · {now} · 대기 6모듈",
                }
            )
            return
        if path == "/":
            self.path = "/index.html"
        super().do_GET()

    def _send_json(self, payload: dict, status: HTTPStatus = HTTPStatus.OK) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def end_headers(self) -> None:
        if self.path.endswith((".html", ".js", ".css", ".json")):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main() -> None:
    parser = argparse.ArgumentParser(description="업무 통합 ERP 스타터 셸 로컬 서버")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=0)
    args = parser.parse_args()

    handler = partial(StarterHandler, directory=str(ROOT))
    server = ThreadingHTTPServer((args.host, args.port), handler)
    actual_port = server.server_address[1]
    display_host = "localhost" if args.host in {"127.0.0.1", "localhost"} else args.host
    print(f"ERP starter shell running at http://{display_host}:{actual_port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n서버를 종료했습니다.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
