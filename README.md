# Saanjh Vilas (sample hotel website)

A sample website for Saanjh Vilas, a made-up heritage resort. Guests can browse the rooms, amenities and restaurant, and plan stays, weddings and private gatherings.

## Sample mode

This is a sample site. While `SAMPLE_SITE` is `true` in `src/config/site.ts`, a banner says so, the enquiry forms don't save anything, and contact buttons reach the designer. For a real hotel, put its contact details in that file and set `SAMPLE_SITE` to `false`.

## Built with

- React and TypeScript, built with Vite
- Tailwind CSS and shadcn/ui components
- Supabase for data

## Run it locally

```sh
npm install
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in a `.env` file.

Built by [Deepak Dohaiya](https://github.com/dronzr).
