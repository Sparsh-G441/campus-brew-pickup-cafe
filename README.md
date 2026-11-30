# Campus Brew Pickup Cafe

I built the full one-page cafe site with pickup ordering. I tested it at desktop and phone widths: added items, changed quantities, checked out and got pickup code #TSC-2215. The menu and order APIs also work. The test orders I created have been deleted.

What's on the page: an animated headline, a scrolling text strip and a menu of 10 items in ₹ that customers can filter by category. After that come your story, a photo gallery, hours with a live open/closed badge, directions and a student-discount footer.

Ordering: customers open a cart, pick a quantity, enter their name, phone and pickup time, then get a confirmation screen with a pickup code. The server sets every price, so totals can't be changed from the browser.
Can you rebuil this and help me host it permanently

⚠️ Payments are in DEMO MODE (pay at pickup). You skipped the Razorpay keys, so no money is collected online. The Razorpay payment window and server-side payment check are already built and switch on once your keys are saved. They haven't been tested yet because there are no keys.

Placeholders to replace: address, campus name, city, email, phone and Instagram handle. The hours (8 AM–3 AM daily), the 15% student discount, the menu items and the story text are sample content I wrote. The name and logo are placeholders too.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://campus-brew-pickup-cafe.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f666d163-edfa-4fa7-88a6-e496a88a48ba).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
