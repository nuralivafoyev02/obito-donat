export function isImmersiveCommercePath(pathname: string) {
  return (
    pathname.startsWith("/game/") ||
    pathname.startsWith("/checkout/") ||
    pathname.startsWith("/order/") ||
    pathname === "/success" ||
    pathname === "/failed"
  );
}

export function shouldHideMobileTabBar(pathname: string) {
  return isImmersiveCommercePath(pathname);
}

export function shouldCompactSupportTrigger(pathname: string) {
  return isImmersiveCommercePath(pathname);
}

export function shouldHideSupportTrigger(pathname: string) {
  return (
    pathname.startsWith("/checkout/") ||
    pathname.startsWith("/game/") ||
    pathname === "/success" ||
    pathname === "/failed"
  );
}
