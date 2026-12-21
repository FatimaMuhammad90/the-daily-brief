import { publicationName } from "@/lib/config";

export default function Footer() {
  return <footer className="site-footer"><div><strong>{publicationName}</strong><span>Clear reporting for a changing world.</span></div><p>Created by Fatima Muhummad <span aria-hidden="true">·</span> SP24-BCS-030</p><small>© 2026 The Daily Brief. All rights reserved.</small></footer>;
}
