# Website ng E&E Prints Design and Printing Services

Libreng website ng E&E Prints, naka-host sa Render. Kusang nag-a-update ang website tuwing may babaguhin dito.

## Paano baguhin ang presyo (sa phone o computer)

1. Buksan ang file na **`presyo.txt`** dito sa GitHub.
2. Pindutin ang **lapis (Edit)** sa kanang itaas.
3. Palitan lang ang numero sa dulo ng linya. Halimbawa, kapag ₱4 na ang dating ₱3:
   `Print (kada page) | B&W – Short o A4 | 3` → `Print (kada page) | B&W – Short o A4 | 4`
4. Pindutin ang **Commit changes** (dalawang beses kung magtanong ulit).
5. Pagkalipas ng 1 hanggang 3 minuto, nasa website na ang bagong presyo, at kusa ring magbabago ang petsa ng "Na-update".

Mga patakaran:
- Walang ₱ at walang kuwit sa libo: `1200`, hindi `₱1,200`.
- Kung walang tiyak na presyo, isulat ang `Magtanong`.
- Puwedeng magdagdag ng bagong linya: `Kategorya | Item | Presyo | Paalala`. Ang Paalala ay puwedeng wala.
- Ang linyang nagsisimula sa `#` ay hindi lalabas sa website.

Puwede ring sabihin na lang kay Claude ang bagong presyo, at siya ang mag-a-update.

## Mga file

- `presyo.txt` — ang price list
- `template.html` — ang disenyo at laman ng page
- `logo.jpg` — ang logo
- `shop-harap.jpg`, `shop-paninda.jpg`, `shop-loob.jpg` — mga litrato ng shop
- `build.js` — pinagsasama ang template at presyo (pinapatakbo ng Render, walang kailangang i-install)
