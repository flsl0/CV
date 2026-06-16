var glob = require('glob');

module.exports = {
 entry: "./dist/index.js",
  output: {
  path: __dirname + '/package',
  filename: 'bundle.js'
  }
};

