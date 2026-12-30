const adUnits = {
    "728x90": {
        key: "433319836703c5a991b59400e6a0d6d9",
        width: 728,
        height: 90
    },
    "300x250": {
        key: "336ea1d37c36efa7507431ab6f75bb90",
        width: 300,
        height: 250
    }
};

document.querySelectorAll(".adsterra-slot").forEach((slot) => {
    const size = slot.dataset.adsterraSize;
    const ad = adUnits[size];
    if (!ad) {
        throw new Error(`Unsupported Adsterra slot size: ${size}`);
    }

    const frame = document.createElement("iframe");
    frame.title = "Advertisement";
    frame.width = String(ad.width);
    frame.height = String(ad.height);
    frame.loading = "lazy";
    frame.setAttribute("sandbox", "allow-scripts allow-popups");
    frame.srcdoc = `<!doctype html>
<html>
<head><meta name="viewport" content="width=${ad.width}, initial-scale=1"></head>
<body style="margin:0">
<script>
var atOptions = {
  'key' : '${ad.key}',
  'format' : 'iframe',
  'height' : ${ad.height},
  'width' : ${ad.width},
  'params' : {}
};
</script>
<script data-cfasync="false" src="https://bauval.org/22/${ad.key}"></script>
</body>
</html>`;
    slot.append(frame);
});
