import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Yahan '/' aur products ke sath-sath sign-in pages ko bhi public kiya hai
const isPublicRoute = createRouteMatcher([
  '/', 
  '/all-products', 
  '/api/webhook',
  '/sign-in(.*)',
  '/sign-up(.*)'
]);

export default clerkMiddleware(async (auth, req) => {
  // Agar page public nahi hai, toh login zaroori hai (automatically Login page par bhej dega)
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};