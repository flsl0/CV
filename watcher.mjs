const killServer = () => $`pgrep -f sirv | xargs kill`.nothrow();

const startServer = () => $`npm exec sirv-cli -- --host 127.0.0.1 --port 9000`.nothrow();

startServer();

const tailwindWatcher = $`npx @tailwindcss/cli -i ./styles/input.css -o ./styles/output.css --watch`;

tailwindWatcher.pipe(process.stdout);

const legoWatcher = $`npx lego -w`;

legoWatcher.pipe(process.stdout);

require("chokidar").watch(".", {
  ignored: (path, stats) => ["dist/", "lib/", "node_modules/"].some(dir => path.includes(dir))
})
.on("change", () => killServer().then(startServer));

if (fs.existsSync("./userspace.js")) require("./userspace.js")({ tailwindWatcher, legoWatcher });
