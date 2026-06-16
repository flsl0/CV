const isRedacted = true;

const labels = isRedacted ? "redacted.json" : "data.json";

const photo = isRedacted ? "./assets/anon.png" : "./assets/me.jpg";

const replaceLabels = async () => {

    const tmp = tmpfile();

    await $`tmp=$(mktemp) && jq '.photo = "${photo}"' ${labels} > "$tmp" && mv "$tmp" ${labels}`
        .catch(console.log);

    await $`jq -r 'to_entries[] | "s|{{[[:space:]]*\\(.key)[[:space:]]*}}|\\(.value)|g"' ${labels} > ${tmp}`
        .catch(console.log);

    await $`find dist -name "*.js" -exec sed -i -f ${tmp} {} +`
        .catch(console.log);

    await $`rm ${tmp}`.nothrow();
}

module.exports = async function ({ tailwindWatcher, legoWatcher }) {

    if (isRedacted) await $`./redact.sh`.catch(console.log);

    $`npx lego`.then(replaceLabels);

    require("readline").createInterface({
        input: legoWatcher.stdout,
    })
    .on('line', (line) => {
        if (line.includes('recompiled')) replaceLabels();
    });
}
