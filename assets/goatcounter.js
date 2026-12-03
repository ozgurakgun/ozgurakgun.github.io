(() => {
    window.goatcounter = { path: (path) => location.host + path };

    const script = document.createElement("script");
    script.dataset.goatcounter = "https://ozgurakgun.goatcounter.com/count";
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    document.head.appendChild(script);
})();
