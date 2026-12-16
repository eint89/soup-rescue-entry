import { writeFileSync } from "node:fs";

const rescue = [
  "1. Heat off. Ladle out 4 cups broth; chill or freeze it to season rice or beans later.",
  "2. Replace with 4 cups hot water, 2 peeled potatoes in 1-inch chunks, and 1 sliced carrot. Simmer 12 minutes.",
  "3. Add 1 cup frozen peas or corn plus 1 tablespoon lemon juice or vinegar. Simmer 2 minutes.",
  "4. Taste: still salty, swap another cup of broth for water; bland, return saved broth 2 tablespoons at a time; harsh, add 1 teaspoon sugar.",
  "5. Serve now (about 16 minutes total), potatoes left in.",
  "Why it works: replacing broth dilutes salt, unsalted vegetables add bulk and sweetness, and acid balances flavour; potato absorbs seasoned liquid, not salt alone.",
].join("\n");

writeFileSync("entry.txt", rescue + "\n", "utf8");
console.log(rescue);
