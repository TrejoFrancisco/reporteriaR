export {default} from "next-auth/middleware";
import { NextResponse } from 'next/server';
import { withAuth, NextRequestWithAuth } from 'next-auth/middleware';
import type { NextRequest } from 'next/server';

export const config = {
    matcher: ["/reporteria/:path*"]
}