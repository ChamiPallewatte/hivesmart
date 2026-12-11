import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.hivesmartpro.com') {
    url.hostname = 'hivesmartpro.com';
    return Response.redirect(url.toString(), 301);
  }
  return next();
});
