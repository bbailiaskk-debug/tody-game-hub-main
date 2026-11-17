# Todor's Gaming Hub

Направи ми същия сайт като на снимките, които качих – модерен гейминг уебсайт за "Todor Khristov " с тъмен дизайн, зелени акценти, секция за игри и информация за YouTube канала ми.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tody-game-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/59aa9126-2ddc-4a06-9b72-980379a117b0).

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

`npm run dev` builds and runs the app in Wrangler's local Cloudflare Worker
runtime so chat and Durable Object endpoints are available. Use
`npm run dev:vite` for Vite's hot-reloading UI development; that mode does not
provide the chat Durable Object binding.

### Автоматично commit и push

Стартирайте `npm run auto:push`, за да следи файловете и след промяна да изпълнява
`git add .`, `git commit -m "auto update"` и `git push`. Кратки поредици от промени
се обединяват в един commit. Спрете наблюдението с `Ctrl+C`.

За безопасност скриптът отказва да стартира, ако има незаписани промени или
текущият branch няма upstream. Проверете `.gitignore` преди употреба, тъй като
всички незабранени за Git промени могат да бъдат автоматично качени.
