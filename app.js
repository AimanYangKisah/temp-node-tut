// npm - global command, comes with node
// npm --version

// local dependency - use it only in this particular project
// npm i<packageName>

// golbal dependency - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (windows)

// package.json - manifest file (stores important info aout project/package)'
// manual approach (create paackage.json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

const _ = require('lodash');

const items = [1,[2,[3,[4]]]]
const newItems = _.flattenDeep(items);
console.log(newItems)
