export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/reporteria/:path*",
    // "/dashboard/:path*",
  ],
};
