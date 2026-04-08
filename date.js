      (function () {
        var I18N = {
          en: {
            htmlLang: "en",
            title: "Date & Unix timestamp tools",
            heading: "Date difference",
            subtitle:
              "Pick two date & time values — the difference includes days, hours, minutes, and seconds (browser local wall time).",
            seoDescription:
              "Free online date tools: date & time difference, Unix timestamp ↔ zoned time and UTC. In your browser; English, German, and Portuguese.",
            ogLocale: "en_US",
            from: "From",
            to: "To",
            diff: "Difference",
            day: "day",
            days: "days",
            diffSubSecond: "Less than 1 second",
            negativeHint: "(end is before start)",
            invalidDate: "Invalid date or time.",
            diffExactlyZero: "No difference",
            hour: "hour",
            hours: "hours",
            minute: "minute",
            minutes: "minutes",
            second: "second",
            seconds: "seconds",
            diffDetailLine: "≈ {totalDays} total days · ≈ {totalHours} h · ≈ {weeks} wk",
            intlLocale: "en-US",
            tsCardDecodeTitle: "Unix timestamp → date & time",
            tsCardEncodeTitle: "Date & time → Unix",
            tsUnixLabel: "Unix timestamp (seconds or milliseconds)",
            tsZonedLabel: "Time in selected zone",
            tsUtcLabel: "UTC (ISO 8601)",
            tsDtLabel: "Date and time",
            tsSecLabel: "Unix seconds",
            tsMsLabel: "Unix milliseconds",
            tsUnixPlaceholder: "1700000000",
            tsGlobalTzLabel: "Global time zone",
            tsGlobalTzShort: "TZ",
            tsGlobalTzSubtitle: "All Unix conversions below use this zone.",
            tsTzLocal: "This device (browser local)",
            tsTzSearchPlaceholder: "Search city, region, or zone…",
            tsTzTypeToSearch: "Type to filter the full IANA list (400+ zones).",
            tsTzBrowserQuick: "Browser default: {zone}",
            tsTzManyMatches: "Many matches — keep typing to narrow the list.",
            tsTzNoHits: "No time zone matches your search.",
            invalidTs: "Invalid timestamp.",
            noTzLib: "Time zone library failed to load. Refresh or check your connection.",
            interpretedAsMs: "Interpreted as milliseconds (≥10¹²).",
          },
          de: {
            htmlLang: "de",
            title: "Datum & Unix-Tools",
            heading: "Datumsdifferenz",
            subtitle:
              "Zwei Datum/Uhrzeit-Werte wählen — Differenz in Tagen, Stunden, Minuten und Sekunden (lokale Wandzeit des Browsers).",
            seoDescription:
              "Kostenlose Online-Datums-Tools: Datum/Uhrzeit-Differenz, Unix-Zeitstempel ↔ Ortszeit und UTC. Im Browser; Deutsch, Englisch und Portugiesisch.",
            ogLocale: "de_DE",
            from: "Von",
            to: "Bis",
            diff: "Differenz",
            day: "Tag",
            days: "Tage",
            diffSubSecond: "Weniger als 1 Sekunde",
            negativeHint: "(Ende liegt vor Start)",
            invalidDate: "Ungültiges Datum oder Uhrzeit.",
            diffExactlyZero: "Keine Differenz",
            hour: "Stunde",
            hours: "Stunden",
            minute: "Minute",
            minutes: "Minuten",
            second: "Sekunde",
            seconds: "Sekunden",
            diffDetailLine: "≈ {totalDays} Tage gesamt · ≈ {totalHours} h · ≈ {weeks} Wo.",
            intlLocale: "de-DE",
            tsCardDecodeTitle: "Unix-Zeitstempel → Datum und Uhrzeit",
            tsCardEncodeTitle: "Datum und Uhrzeit → Unix",
            tsUnixLabel: "Unix-Zeitstempel (Sekunden oder Millisekunden)",
            tsZonedLabel: "Zeit in der gewählten Zone",
            tsUtcLabel: "UTC (ISO 8601)",
            tsDtLabel: "Datum und Uhrzeit",
            tsSecLabel: "Unix-Sekunden",
            tsMsLabel: "Unix-Millisekunden",
            tsUnixPlaceholder: "1700000000",
            tsGlobalTzLabel: "Globale Zeitzone",
            tsGlobalTzShort: "TZ",
            tsGlobalTzSubtitle: "Gilt für alle Unix-Umrechnungen unten.",
            tsTzLocal: "Gerät (Browser, lokal)",
            tsTzSearchPlaceholder: "Stadt, Region oder Zone suchen…",
            tsTzTypeToSearch: "Tippen, um die ganze IANA-Liste zu filtern (400+ Zonen).",
            tsTzBrowserQuick: "Browser-Vorgabe: {zone}",
            tsTzManyMatches: "Sehr viele Treffer — weiter eintippen.",
            tsTzNoHits: "Keine Zeitzone passt zur Suche.",
            invalidTs: "Ungültiger Zeitstempel.",
            noTzLib: "Zeitzone-Bibliothek nicht geladen. Seite neu laden oder Verbindung prüfen.",
            interpretedAsMs: "Als Millisekunden gelesen (≥10¹²).",
          },
          pt: {
            htmlLang: "pt",
            title: "Datas e timestamp Unix",
            heading: "Diferença entre datas",
            subtitle:
              "Escolha duas data/hora — a diferença inclui dias, horas, minutos e segundos (horário local do navegador).",
            seoDescription:
              "Ferramentas online gratuitas: diferença data/hora, timestamp Unix ↔ horário local e UTC. No navegador; português, inglês e alemão.",
            ogLocale: "pt_BR",
            from: "De",
            to: "Até",
            diff: "Diferença",
            day: "dia",
            days: "dias",
            diffSubSecond: "Menos de 1 segundo",
            negativeHint: "(o fim é antes do início)",
            invalidDate: "Data ou hora inválida.",
            diffExactlyZero: "Sem diferença",
            hour: "hora",
            hours: "horas",
            minute: "minuto",
            minutes: "minutos",
            second: "segundo",
            seconds: "segundos",
            diffDetailLine: "≈ {totalDays} dias no total · ≈ {totalHours} h · ≈ {weeks} sem.",
            intlLocale: "pt-BR",
            tsCardDecodeTitle: "Timestamp Unix → data e hora",
            tsCardEncodeTitle: "Data e hora → Unix",
            tsUnixLabel: "Timestamp Unix (segundos ou milissegundos)",
            tsZonedLabel: "Horário na zona selecionada",
            tsUtcLabel: "UTC (ISO 8601)",
            tsDtLabel: "Data e hora",
            tsSecLabel: "Segundos Unix",
            tsMsLabel: "Milissegundos Unix",
            tsUnixPlaceholder: "1700000000",
            tsGlobalTzLabel: "Fuso horário global",
            tsGlobalTzShort: "TZ",
            tsGlobalTzSubtitle: "Todas as conversões Unix abaixo usam este fuso.",
            tsTzLocal: "Este dispositivo (local do navegador)",
            tsTzSearchPlaceholder: "Cidade, região ou zona…",
            tsTzTypeToSearch: "Digite para filtrar a lista IANA completa (400+ zonas).",
            tsTzBrowserQuick: "Padrão do navegador: {zone}",
            tsTzManyMatches: "Muitos resultados — digite mais para refinar.",
            tsTzNoHits: "Nenhum fuso corresponde à busca.",
            invalidTs: "Timestamp inválido.",
            noTzLib: "Biblioteca de fuso não carregou. Atualize a página ou verifique a conexão.",
            interpretedAsMs: "Interpretado como milissegundos (≥10¹²).",
          },
        };

        function resolveLocale() {
          var list = [];
          if (navigator.languages && navigator.languages.length) {
            for (var i = 0; i < navigator.languages.length; i++) list.push(navigator.languages[i]);
          }
          if (navigator.language) list.push(navigator.language);
          for (var j = 0; j < list.length; j++) {
            var raw = (list[j] || "").toLowerCase().trim();
            if (!raw) continue;
            if (raw === "de" || raw.indexOf("de-") === 0) return "de";
            if (raw === "pt" || raw.indexOf("pt-") === 0) return "pt";
            if (raw === "en" || raw.indexOf("en-") === 0) return "en";
          }
          return "en";
        }

        function setMetaContent(selector, content) {
          var el = document.querySelector(selector);
          if (el) el.setAttribute("content", content);
        }

        function applySeoMeta(m) {
          setMetaContent("#meta-description", m.seoDescription);
          setMetaContent("#og-title", m.title);
          setMetaContent("#og-description", m.seoDescription);
          setMetaContent("#og-locale", m.ogLocale);
          setMetaContent("#twitter-title", m.title);
          setMetaContent("#twitter-description", m.seoDescription);
        }

        var locale = resolveLocale();
        var msg = I18N[locale] || I18N.en;

        document.documentElement.lang = msg.htmlLang;
        document.title = msg.title;
        applySeoMeta(msg);
        document.getElementById("i18n-title").textContent = msg.heading;
        document.getElementById("i18n-subtitle").textContent = msg.subtitle;
        document.getElementById("i18n-label-from").textContent = msg.from;
        document.getElementById("i18n-label-to").textContent = msg.to;
        document.getElementById("i18n-diff-label").textContent = msg.diff;

        document.getElementById("i18n-ts-decode-title").textContent = msg.tsCardDecodeTitle;
        document.getElementById("i18n-ts-encode-title").textContent = msg.tsCardEncodeTitle;
        document.getElementById("i18n-ts-unix-label").textContent = msg.tsUnixLabel;
        document.getElementById("i18n-ts-local-label").textContent = msg.tsZonedLabel;
        document.getElementById("i18n-ts-utc-label").textContent = msg.tsUtcLabel;
        document.getElementById("i18n-ts-dt-label").textContent = msg.tsDtLabel;
        document.getElementById("i18n-ts-tz-label").textContent = msg.tsGlobalTzShort;
        document
          .getElementById("global-tz-mini")
          .setAttribute("aria-label", msg.tsGlobalTzLabel + " — " + msg.tsGlobalTzSubtitle);
        document.getElementById("i18n-ts-sec-label").textContent = msg.tsSecLabel;
        document.getElementById("i18n-ts-ms-label").textContent = msg.tsMsLabel;
        document.getElementById("ts-unix-in").setAttribute("placeholder", msg.tsUnixPlaceholder);
        document.getElementById("ts-tz-filter").setAttribute("placeholder", msg.tsTzSearchPlaceholder);
        document.getElementById("ts-tz-filter").setAttribute("aria-label", msg.tsTzSearchPlaceholder);

        var fromEl = document.getElementById("from");
        var toEl = document.getElementById("to");
        var daysOut = document.getElementById("days-out");
        var detailOut = document.getElementById("detail-out");

        var tsUnixIn = document.getElementById("ts-unix-in");
        var tsLocalOut = document.getElementById("ts-local-out");
        var tsUtcOut = document.getElementById("ts-utc-out");
        var tsUnixMeta = document.getElementById("ts-unix-meta");
        var tsDtIn = document.getElementById("ts-dt-in");
        var tsSecOut = document.getElementById("ts-sec-out");
        var tsMsOut = document.getElementById("ts-ms-out");

        var tzAllZones = [];
        var tzResolved = "";
        var tzSelected = "__local__";

        var tzPicker = document.getElementById("tz-picker");
        var tzTrigger = document.getElementById("ts-tz-trigger");
        var tzTriggerText = document.getElementById("ts-tz-trigger-text");
        var tzPanel = document.getElementById("ts-tz-panel");
        var tzFilter = document.getElementById("ts-tz-filter");
        var tzList = document.getElementById("ts-tz-list");

        function nowDatetimeLocal() {
          var d = new Date();
          var y = d.getFullYear();
          var mo = String(d.getMonth() + 1).padStart(2, "0");
          var day = String(d.getDate()).padStart(2, "0");
          var h = String(d.getHours()).padStart(2, "0");
          var mi = String(d.getMinutes()).padStart(2, "0");
          var s = String(d.getSeconds()).padStart(2, "0");
          return y + "-" + mo + "-" + day + "T" + h + ":" + mi + ":" + s;
        }

        /** Sets value + defaultValue; falls back to minute precision if the browser rejects :ss. */
        function applyDatetimeLocalValue(el, localIso) {
          if (!el || !localIso) return;
          el.value = localIso;
          el.defaultValue = localIso;
          if (!el.value && localIso.length >= 16) {
            var short = localIso.slice(0, 16);
            el.value = short;
            el.defaultValue = short;
          }
        }

        function diffDateTimeLocalMs(fromVal, toVal) {
          var a = parseDatetimeLocal(fromVal);
          var b = parseDatetimeLocal(toVal);
          if (!a || !b) return null;
          return b.getTime() - a.getTime();
        }

        function splitAbsMsToParts(absMs) {
          var totalSec = Math.floor(absMs / 1000);
          var d = Math.floor(totalSec / 86400);
          totalSec -= d * 86400;
          var h = Math.floor(totalSec / 3600);
          totalSec -= h * 3600;
          var m = Math.floor(totalSec / 60);
          var s = totalSec - m * 60;
          return { d: d, h: h, m: m, s: s };
        }

        function formatDurationBreakdown(absMs) {
          if (absMs === 0) return msg.diffExactlyZero;
          if (absMs < 1000) return msg.diffSubSecond;
          var p = splitAbsMsToParts(absMs);
          var segs = [];
          if (p.d > 0) segs.push(p.d + " " + (p.d === 1 ? msg.day : msg.days));
          if (p.h > 0) segs.push(p.h + " " + (p.h === 1 ? msg.hour : msg.hours));
          if (p.m > 0) segs.push(p.m + " " + (p.m === 1 ? msg.minute : msg.minutes));
          if (p.s > 0) segs.push(p.s + " " + (p.s === 1 ? msg.second : msg.seconds));
          if (segs.length === 0) return msg.diffSubSecond;
          return segs.join(", ");
        }

        function formatDiffDetailLine(msAbs) {
          var ad = msAbs / 86400000;
          var ah = msAbs / 3600000;
          var w = ad / 7;
          return msg.diffDetailLine
            .replace("{totalDays}", ad.toFixed(4))
            .replace("{totalHours}", ah.toFixed(2))
            .replace("{weeks}", w.toFixed(2));
        }

        function parseUnixInput(raw) {
          if (raw == null) return null;
          var s = String(raw).trim().replace(/\s+/g, "");
          if (s === "") return null;
          var n = Number(s);
          if (!Number.isFinite(n)) return null;
          var abs = Math.abs(n);
          var asMs = abs >= 1e12;
          var ms = asMs ? Math.round(n) : Math.round(n * 1000);
          return { ms: ms, asMs: asMs };
        }

        function formatLocalFromMs(ms) {
          try {
            return new Date(ms).toLocaleString(msg.intlLocale, {
              dateStyle: "medium",
              timeStyle: "medium",
            });
          } catch (e) {
            return new Date(ms).toLocaleString();
          }
        }

        function formatZonedFromMs(ms) {
          if (tzSelected === "__local__") {
            return formatLocalFromMs(ms);
          }
          try {
            return new Date(ms).toLocaleString(msg.intlLocale, {
              timeZone: tzSelected,
              dateStyle: "medium",
              timeStyle: "medium",
            });
          } catch (e) {
            try {
              return new Date(ms).toLocaleString(undefined, {
                timeZone: tzSelected,
                dateStyle: "medium",
                timeStyle: "medium",
              });
            } catch (e2) {
              return formatLocalFromMs(ms);
            }
          }
        }

        function parseDatetimeLocal(value) {
          if (!value) return null;
          var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/.exec(value);
          if (!m) return null;
          var y = parseInt(m[1], 10);
          var mo = parseInt(m[2], 10) - 1;
          var d = parseInt(m[3], 10);
          var h = parseInt(m[4], 10);
          var mi = parseInt(m[5], 10);
          var sec = m[6] != null ? parseInt(m[6], 10) : 0;
          var dt = new Date(y, mo, d, h, mi, sec, 0);
          if (
            dt.getFullYear() !== y ||
            dt.getMonth() !== mo ||
            dt.getDate() !== d ||
            dt.getHours() !== h ||
            dt.getMinutes() !== mi ||
            dt.getSeconds() !== sec
          ) {
            return null;
          }
          return dt;
        }

        function parseDatetimeLocalParts(value) {
          if (!value) return null;
          var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/.exec(value);
          if (!m) return null;
          return {
            year: parseInt(m[1], 10),
            month: parseInt(m[2], 10),
            day: parseInt(m[3], 10),
            hour: parseInt(m[4], 10),
            minute: parseInt(m[5], 10),
            second: m[6] != null ? parseInt(m[6], 10) : 0,
          };
        }

        function fallbackTimeZones() {
          return [
            "UTC",
            "Africa/Cairo",
            "America/Argentina/Buenos_Aires",
            "America/Chicago",
            "America/Denver",
            "America/Los_Angeles",
            "America/Mexico_City",
            "America/New_York",
            "America/Sao_Paulo",
            "Asia/Dubai",
            "Asia/Hong_Kong",
            "Asia/Kolkata",
            "Asia/Shanghai",
            "Asia/Tokyo",
            "Australia/Melbourne",
            "Australia/Sydney",
            "Europe/Amsterdam",
            "Europe/Berlin",
            "Europe/London",
            "Europe/Madrid",
            "Europe/Moscow",
            "Europe/Paris",
            "Pacific/Auckland",
          ];
        }

        function buildTimezoneList() {
          tzResolved =
            typeof Intl !== "undefined" && Intl.DateTimeFormat
              ? Intl.DateTimeFormat().resolvedOptions().timeZone || ""
              : "";

          var zones = [];
          try {
            if (typeof Intl !== "undefined" && typeof Intl.supportedValuesOf === "function") {
              zones = Intl.supportedValuesOf("timeZone");
            }
          } catch (e) {}
          if (!zones || zones.length === 0) zones = fallbackTimeZones();

          zones = zones.slice();
          if (tzResolved && zones.indexOf(tzResolved) === -1) {
            zones.push(tzResolved);
          }

          zones.sort(function (a, b) {
            return a.localeCompare(b);
          });
          tzAllZones = zones;

          if (tzResolved) {
            tzSelected = tzResolved;
          } else {
            tzSelected = "__local__";
          }
          if (tzSelected !== "__local__" && tzAllZones.indexOf(tzSelected) === -1) {
            tzSelected = "__local__";
          }
        }

        function updateTzTriggerLabel() {
          if (tzSelected === "__local__") {
            tzTriggerText.textContent = msg.tsTzLocal;
          } else {
            tzTriggerText.textContent = tzSelected;
          }
        }

        function setTzSelection(zone) {
          tzSelected = zone;
          updateTzTriggerLabel();
        }

        function closeTzPanel() {
          tzPanel.hidden = true;
          tzPicker.classList.remove("is-open");
          tzTrigger.setAttribute("aria-expanded", "false");
        }

        function openTzPanel() {
          tzPanel.hidden = false;
          tzPicker.classList.add("is-open");
          tzTrigger.setAttribute("aria-expanded", "true");
          tzFilter.value = "";
          renderTzList();
          setTimeout(function () {
            tzFilter.focus();
          }, 0);
        }

        function localOptionMatchesQuery(ql) {
          if (!ql) return false;
          var l = msg.tsTzLocal.toLowerCase();
          if (l.indexOf(ql) >= 0) return true;
          if ("local".indexOf(ql) === 0) return true;
          return false;
        }

        function renderTzList() {
          var ql = (tzFilter.value || "").trim().toLowerCase();
          tzList.innerHTML = "";

          function appendOption(value, label) {
            var li = document.createElement("li");
            li.setAttribute("role", "option");
            li.className = "tz-item" + (value === tzSelected ? " is-active" : "");
            li.setAttribute("data-value", value);
            li.textContent = label;
            tzList.appendChild(li);
          }

          function appendHint(text) {
            var li = document.createElement("li");
            li.className = "tz-hint";
            li.setAttribute("role", "presentation");
            li.textContent = text;
            tzList.appendChild(li);
          }

          if (!ql) {
            appendOption("__local__", msg.tsTzLocal);
            if (tzResolved) {
              appendOption(tzResolved, msg.tsTzBrowserQuick.replace("{zone}", tzResolved));
            }
            appendHint(msg.tsTzTypeToSearch);
            return;
          }

          if (localOptionMatchesQuery(ql)) {
            appendOption("__local__", msg.tsTzLocal);
          }

          var hits = [];
          var i;
          for (i = 0; i < tzAllZones.length; i++) {
            var z = tzAllZones[i];
            if (z.toLowerCase().indexOf(ql) >= 0) hits.push(z);
          }
          hits.sort(function (a, b) {
            var al = a.toLowerCase();
            var bl = b.toLowerCase();
            var as = al.indexOf(ql) === 0 ? 0 : 1;
            var bs = bl.indexOf(ql) === 0 ? 0 : 1;
            if (as !== bs) return as - bs;
            return a.localeCompare(b);
          });

          var maxN = 80;
          for (i = 0; i < hits.length && i < maxN; i++) {
            appendOption(hits[i], hits[i]);
          }
          if (hits.length > maxN) {
            appendHint(msg.tsTzManyMatches);
          }
          if (hits.length === 0 && tzList.querySelectorAll(".tz-item").length === 0) {
            appendHint(msg.tsTzNoHits);
          }
        }

        function updateTsUnix() {
          var parsed = parseUnixInput(tsUnixIn.value);
          if (parsed === null) {
            tsLocalOut.textContent = "—";
            tsUtcOut.textContent = "—";
            tsUnixMeta.textContent = "";
            return;
          }
          var ms = parsed.ms;
          var d = new Date(ms);
          if (isNaN(d.getTime())) {
            tsLocalOut.textContent = msg.invalidTs;
            tsUtcOut.textContent = "—";
            tsUnixMeta.textContent = "";
            return;
          }
          tsLocalOut.textContent = formatZonedFromMs(ms);
          tsUtcOut.textContent = d.toISOString();
          tsUnixMeta.textContent = parsed.asMs ? msg.interpretedAsMs : "";
        }

        function updateTsDt() {
          var value = tsDtIn.value;
          if (!value) {
            tsSecOut.textContent = "—";
            tsMsOut.textContent = "—";
            return;
          }
          var zone = tzSelected;
          var ms;
          if (zone === "__local__") {
            var dtLocal = parseDatetimeLocal(value);
            if (!dtLocal) {
              tsSecOut.textContent = msg.invalidTs;
              tsMsOut.textContent = "—";
              return;
            }
            ms = dtLocal.getTime();
          } else {
            var parts = parseDatetimeLocalParts(value);
            if (!parts) {
              tsSecOut.textContent = msg.invalidTs;
              tsMsOut.textContent = "—";
              return;
            }
            if (typeof luxon === "undefined" || !luxon.DateTime) {
              tsSecOut.textContent = msg.noTzLib;
              tsMsOut.textContent = "—";
              return;
            }
            var zdt = luxon.DateTime.fromObject(
              {
                year: parts.year,
                month: parts.month,
                day: parts.day,
                hour: parts.hour,
                minute: parts.minute,
                second: parts.second,
              },
              { zone: zone }
            );
            if (!zdt.isValid) {
              tsSecOut.textContent = msg.invalidTs;
              tsMsOut.textContent = "—";
              return;
            }
            ms = zdt.toMillis();
          }
          if (!Number.isFinite(ms)) {
            tsSecOut.textContent = msg.invalidTs;
            tsMsOut.textContent = "—";
            return;
          }
          tsSecOut.textContent = String(Math.floor(ms / 1000));
          tsMsOut.textContent = String(Math.round(ms));
        }

        function update() {
          var from = fromEl.value;
          var to = toEl.value;
          if (!from || !to) {
            daysOut.textContent = "—";
            detailOut.textContent = "";
            return;
          }
          var ms = diffDateTimeLocalMs(from, to);
          if (ms === null) {
            daysOut.textContent = "—";
            detailOut.textContent = msg.invalidDate;
            return;
          }
          if (ms === 0) {
            daysOut.textContent = msg.diffExactlyZero;
            detailOut.textContent = "";
            return;
          }
          var sign = ms < 0 ? -1 : 1;
          var abs = Math.abs(ms);
          var body = formatDurationBreakdown(abs);
          daysOut.textContent = sign < 0 ? "− " + body + " " + msg.negativeHint : body;
          detailOut.textContent = formatDiffDetailLine(abs);
        }

        var nd = nowDatetimeLocal();
        applyDatetimeLocalValue(fromEl, nd);
        applyDatetimeLocalValue(toEl, nd);
        tsUnixIn.value = String(Math.floor(Date.now() / 1000));
        buildTimezoneList();
        updateTzTriggerLabel();
        applyDatetimeLocalValue(tsDtIn, nowDatetimeLocal());

        fromEl.addEventListener("change", update);
        toEl.addEventListener("change", update);
        fromEl.addEventListener("input", update);
        toEl.addEventListener("input", update);
        update();

        tsUnixIn.addEventListener("input", updateTsUnix);
        tsUnixIn.addEventListener("change", updateTsUnix);
        tsDtIn.addEventListener("input", updateTsDt);
        tsDtIn.addEventListener("change", updateTsDt);

        tzTrigger.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (tzPanel.hidden) {
            openTzPanel();
          } else {
            closeTzPanel();
          }
        });

        tzFilter.addEventListener("input", renderTzList);

        tzList.addEventListener("click", function (e) {
          var li = e.target.closest(".tz-item");
          if (!li) return;
          var v = li.getAttribute("data-value");
          if (v == null) return;
          setTzSelection(v);
          closeTzPanel();
          updateTsUnix();
          updateTsDt();
        });

        document.addEventListener("click", function (e) {
          if (tzPanel.hidden) return;
          if (!tzPicker.contains(e.target)) closeTzPanel();
        });

        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !tzPanel.hidden) {
            closeTzPanel();
            tzTrigger.focus();
          }
        });

        updateTsUnix();
        updateTsDt();
      })();
