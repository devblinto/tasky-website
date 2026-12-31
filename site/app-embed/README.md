# The live app in the hero

`public/app` is a built copy of the Tasky app (teamblinto/tasky-app). The hero loads it in a frame, so visitors use the real product.

The copy does not update by itself. After the app changes, rebuild it from an up-to-date checkout with its packages installed, then commit `public/app`:

```
TASKY_APP=/path/to/tasky-app npm run build:app
```

The build leaves the app's source untouched. It swaps in the files here so that the app opens the sample workspace without a login, keeps its page changes out of the visitor's address bar, starts with fresh sample data on every load, and hides the floating "Demo" button.
