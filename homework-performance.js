var githubURL =
      "https://raw.githubusercontent.com/Eric2626/web-programming/main/";

    var homework = [];

    for (var i = 1; i <= 13; i++) {
      homework[i] = [];
    }

    homework[2] = [
      "week2/Task1 Convert dip soup into semanting HTML.html",
      "week2/Task2_Blog artice with header &amp;footer.html",
      "week2/Task3_Figure, figcaption&amp;time.html",
      "week2/Task4_FAQ with details & summary.html",
      "week2/Task5_Full Semantic Portfolio Page.html",
      "week2/Task6_Fix semantic errors.html",
      "week2/Task7_Quatation and amp citation page .html",
      "week2/Task8_News Article — All Semantic Elements.html"
    ];

    homework[3] = [
      "week3/Task1_style your first heading.html",
      "week3/Task2_2.html",
      "week3/Task3_Color Palette Card.html",
      "week3/Task4_Box Model Visualisation.html",
      "week3/Task5_Fix the broken CSS.html",
      "week3/Task6_Flexbox  Navigation Bar.html",
      "week3/Task7_Profile card with CSS.html",
      "week3/Task8_Full style sheet.html",
      "week3_1/Task_01_Position_the_Badge.html",
      "week3_1/Task_02_Hover_Card_with_Transition.html",
      "week3_1/Task_03_Loading_Spinner_with_keyframes.html",
      "week3_1/Task_04_CSS_Variables_Theme.html",
      "week3_1/Task_05_Fixed_Navigation_Bar.html",
      "week3_1/Task_06_Responsive_Grid_Page.html",
      "week3_1/Task_07_Complete_CSS_Advanced_Portfolio_Page.html"
    ];

    homework[4] = [
      "week4/task1_click_counter.html",
      "week4/task2_dark_mode_toggle.html",
      "week4/task3_interactive_todo_list.html",
      "week4/task4_live_search_filter.html"
    ];

    // Week 5: JavaScript Basics and Counter.
    homework[5] = [
      "week5/js-basics.html",
      "week5/counter.html"
    ];

    // Week 6: match the lowercase week6 folder and existing filenames.
    homework[6] = [
      "week6/random-joke.html",
      "week6/jsonplaceholder.html",
      "week6/open-meteo.html",
      "week6/random-user.html",
      "week6/pokeapi.html",
      "week6/rest-countries.html"
    ];

    // Week 7: original Book Search plus the HTML Forms practice and homework.
    homework[7] = [
      "week7/book-search.html",
      "week7/login.html",
      "week7/validation.html",
      "week7/css_states.html",
      "week7/homework.html"
    ];

    // Week 8: actual filename as uploaded to the week8 GitHub folder.
    homework[8] = [
      "week8/upgraded registration.html"
    ];

    // Week 9: accessibility practice files from the week9 GitHub folder.
    homework[9] = [
      "week9/Button.html",
      "week9/alt text.html",
      "week9/lighthouse.html",
      "week9/home work accessibility.pdf"
    ];

    // Week 9_2: Web Performance Optimization practice and reports.
    homework["9_2"] = [
      "week9_2/cinereview-all-steps.html",
      "week9_2/e1 lighthouse.html",
      "week9_2/e2.html",
      "week9_2/e 3 defer a sync.html",
      "week9_2/Web Performance Report.pdf",
      "week9_2/memorymatch performance.pdf"
    ];

    // Week 11 Friday: React Components and Props.
    homework[11] = [
      "week11/exercise1-profile-card.html",
      "week11/exercise2-notifications.html",
      "week11/exercise3-reusable-card.html",
      "week11/task11/live/index.html",
      "week11/portfolio-gallery/live/index.html",
      "week11/product-card/index.html",
      "week11/course-catalog/live/index.html",
      "week11/session-name.html",
      "week11/profile-validation.html",
      "week11/personal-notes.html",
      "week11/counter.html",
      "week11/study-queue.html",
      "week11/show-hide-toggle.html",
      "week11/submission-checklist.html",
      "week11/component-lab.html"
    ];

    // Week 12 Monday: React State and useState.
    homework[12] = [
      "week12/counter-with-history/index.html",
      "week12/shopping-cart.html",
      "week12/word-counter.html",
      "week12/toggle-visibility.html",
      "week12/task-list.html",
      "week12/scoreboard.html"
    ];

    // Week 12 Friday: React Effects and API homework.
    homework["12_1"] = [
      "week12_1/weather-dashboard.html",
      "week12_1/page-title-sync.html",
      "week12_1/fetch-user.html",
      "week12_1/stopwatch.html",
      "week12_1/github-user-lookup.html",
      "week12_1/derived-value.html",
      "week12_1/live-clock.html",
      "week12_1/theme-toggle.html",
      "week12_1/run-once.html",
      "week12_1/run-on-change.html"
    ];

    // Week 13 Monday: one React workspace with 3 practice tasks, a challenge, and homework.
    homework[13] = [
      "week13/character-counter.html",
      "week13/contact-form.html",
      "week13/skills-checklist.html",
      "week13/registration-wizard.html",
      "week13/student-profile-editor.html",
      "week13/course-feedback.html",
      "week13/controlled-input.html",
      "week13/focus-file-input.html"
    ];

    homework["13_2"] = [
      "week13_2/link-vs-anchor.html",
      "week13_2/url-parameters.html",
      "week13_2/navigate-replace.html",
      "week13_2/nested-layout.html",
      "week13_2/course-catalog/index.html",
      "week13_2/portfolio.html"
    ];

    homework["14_1"] = [
      "week14_1/async-effect.html",
      "week14_1/post-detail.html",
      "week14_1/json-parsing.html",
      "week14_1/response-check.html",
      "week14_1/repository-explorer.html",
      "week14_1/portfolio.html"
    ];

    homework["14_2"] = [
      "week14_2/read-file.html",
      "week14_2/module-exports.html",
      "week14_2/file-list.html",
      "week14_2/gitignore.html",
      "week14_2/grade-calculator/index.html",
      "week14_2/node-lab/index.html",
      "week14_2/portfolio.html"
    ];

    var currentWeek = 2;
    var currentFile = "";
    var viewNumber = 0;

    // Display Week 9_2 between Week 9 and Week 10.
    var weekTabs = [1, 2, 3, 4, 5, 6, 7, 8, 9, "9_2", 10, 11, 12, "12_1", 13, "13_2", "14_1", "14_2"];
    weekTabs.forEach(function (week) {
      var button = document.createElement("button");
      button.textContent = week === "12_1" ? "Week 12_2" : (Number(week) === 12 ? "week12" : "Week " + week);
      button.value = week;
      button.onclick = function () {
        var selected = this.value.includes("_") ? this.value : Number(this.value);
        showWeek(selected);
        window.history.replaceState(null, "", "#week" + selected);
      };
      document.getElementById("weeks").appendChild(button);
    });

    function getTitle(file) {
      var labels = {
        "week5/js-basics.html": "Task 1 – JavaScript Basics",
        "week5/counter.html": "Task 2 – Counter",
        "week6/random-joke.html": "Task 1 – Random Joke Fetcher",
        "week6/jsonplaceholder.html": "Task 2 – JSONPlaceholder",
        "week6/open-meteo.html": "Task 3 – Open-Meteo Weather",
        "week6/random-user.html": "Task 4 – Random User",
        "week6/pokeapi.html": "Task 5 – PokéAPI",
        "week6/rest-countries.html": "Task 6 – REST Countries",
        "week7/book-search.html": "Task 1 – Book Search",
        "week7/login.html": "Practice E1 – Login Form",
        "week7/validation.html": "Practice E2 – HTML5 Validation",
        "week7/css_states.html": "Practice E3 – CSS Valid / Invalid States",
        "week7/homework.html": "Homework – Student Registration",
        "week8/upgraded registration.html": "Homework – Upgraded Student Registration",
        "week9/Button.html": "Practice E1 – Fix div to Button",
        "week9/alt text.html": "Practice E2 – Add Proper Alt Text",
        "week9/lighthouse.html": "Practice E3 – Lighthouse Accessibility Fixes",
        "week9/home work accessibility.pdf": "Homework – Accessibility Report (95 to 100)",
        "week9_2/cinereview-all-steps.html": "Lab – Fix the Broken Website (All 7 Steps)",
        "week9_2/e1 lighthouse.html": "Practice E1 – Run Lighthouse",
        "week9_2/e2.html": "Practice E2 – Image Optimization",
        "week9_2/e 3 defer a sync.html": "Practice E3 – Defer and Async",
        "week9_2/Web Performance Report.pdf": "Homework – Web Performance Report",
        "week9_2/memorymatch performance.pdf": "Homework – Memory Match Performance Report",
        "week11/exercise1-profile-card.html": "ProfileCard Component",
        "week11/exercise2-notifications.html": "Notification List",
        "week11/exercise3-reusable-card.html": "Reusable Card",
        "week11/task11/live/index.html": "StudentProfileCard",
        "week11/portfolio-gallery/live/index.html": "Portfolio Gallery",
        "week11/product-card/index.html": "ProductCard",
        "week11/course-catalog/live/index.html": "Course Catalog",
        "week11/session-name.html": "Session Name",
        "week11/profile-validation.html": "Profile Validation",
        "week11/personal-notes.html": "Personal Notes",
        "week11/counter.html": "Counter",
        "week11/study-queue.html": "Study Queue",
        "week11/show-hide-toggle.html": "Show / Hide Toggle",
        "week11/submission-checklist.html": "Submission Checklist",
        "week11/component-lab.html": "Component Lab",
        "week12/counter-with-history/index.html": "Counter with history",
        "week12/shopping-cart.html": "Shopping Cart",
        "week12/word-counter.html": "Live Word Counter",
        "week12/toggle-visibility.html": "Toggle Visibility",
        "week12/task-list.html": "Add & Remove Items",
        "week12/scoreboard.html": "ScoreBoard",
        "week12_1/weather-dashboard.html": "Weather",
        "week12_1/page-title-sync.html": "Page Title Sync",
        "week12_1/fetch-user.html": "Fetch User from API",
        "week12_1/stopwatch.html": "Stopwatch",
        "week12_1/github-user-lookup.html": "GitHub User Lookup",
        "week12_1/derived-value.html": "Derived Value",
        "week12_1/live-clock.html": "Live Clock",
        "week12_1/theme-toggle.html": "Theme Toggle",
        "week12_1/run-once.html": "useEffect Run Once",
        "week12_1/run-on-change.html": "useEffect Run on Change",
        "week13/character-counter.html": "Live Character Counter",
        "week13/contact-form.html": "Contact Form with Validation",
        "week13/skills-checklist.html": "Skills Checklist with Counter",
        "week13/registration-wizard.html": "Multi-Step Registration",
        "week13/student-profile-editor.html": "Student Profile Editor",
        "week13/course-feedback.html": "Course Feedback",
        "week13/controlled-input.html": "Controlled Search Bar",
        "week13/focus-file-input.html": "Focus & File Input",
        "week13_2/link-vs-anchor.html": "Link vs Anchor",
        "week13_2/url-parameters.html": "URL Parameters",
        "week13_2/navigate-replace.html": "Navigate & Replace",
        "week13_2/nested-layout.html": "Nested Routes & Outlet",
        "week13_2/course-catalog/index.html": "Course Catalog",
        "week13_2/portfolio.html": "Personal Portfolio – React Router",
        "week14_1/async-effect.html": "Async useEffect",
        "week14_1/post-detail.html": "Post Detail",
        "week14_1/json-parsing.html": "JSON Parsing",
        "week14_1/response-check.html": "Response Check",
        "week14_1/repository-explorer.html": "GitHub Repository Explorer",
        "week14_1/portfolio.html": "GitHub-Powered Portfolio",
        "week14_2/read-file.html": "File Reading",
        "week14_2/module-exports.html": "CommonJS Exports",
        "week14_2/file-list.html": "File List",
        "week14_2/gitignore.html": "Git Ignore",
        "week14_2/grade-calculator/index.html": "Student Grade Calculator",
        "week14_2/node-lab/index.html": "Node.js Server",
        "week14_2/portfolio.html": "Node.js Portfolio"
      };
      if (labels[file]) return labels[file];
      var parts = file.split("/");
      var title = parts[parts.length - 1];
      title = title.replace(/\.html$/i, "").replace(/_/g, " ").replace(/&amp;/g, "&");
      return title.replace(/^task/i, "Task");
    }

    function getFileURL(file) {
      // Convert text such as "&amp;" to the real character "&".
      file = file.replace(/&amp;/g, "&");
      var parts = file.split("/");

      for (var i = 0; i < parts.length; i++) {
        parts[i] = encodeURIComponent(parts[i]);
      }

      return parts.join("/");
    }

    function showWeek(week) {
      currentWeek = week;
      closeViewer();

      document.getElementById("weekTitle").textContent =
        (Number(week) === 12 ? "week12" : "Week " + week);

      var list = document.getElementById("homeworkList");
      list.innerHTML = "";

      var weekButtons =
        document.getElementById("weeks").children;

      for (var i = 0; i < weekButtons.length; i++) {
        weekButtons[i].className = "";

        if (String(weekButtons[i].value) === String(week)) {
          weekButtons[i].className = "active";
        }
      }

      if (homework[week].length === 0) {
        list.textContent = "No homework added yet.";
        return;
      }

      for (var i = 0; i < homework[week].length; i++) {
        var card = document.createElement("div");
        card.className = "card";

        var title = document.createElement("h3");
        title.textContent = getTitle(homework[week][i]);

        // PDFs are documents, not HTML source code. Open/download them directly.
        var file = homework[week][i];
        if (/\.pdf$/i.test(file)) {
          var pdfLink = document.createElement("a");
          pdfLink.className = "site-link";
          pdfLink.style.marginLeft = "0";
          pdfLink.textContent = "View PDF";
          pdfLink.href = getFileURL(file);
          pdfLink.target = "_blank";
          pdfLink.rel = "noopener noreferrer";

          var downloadLink = document.createElement("a");
          downloadLink.className = "site-link";
          downloadLink.textContent = "Download PDF";
          downloadLink.href = getFileURL(file);
          downloadLink.setAttribute("download", "");
          downloadLink.style.backgroundColor = "#2563eb";

          card.appendChild(title);
          card.appendChild(pdfLink);
          card.appendChild(downloadLink);
          list.appendChild(card);
          continue;
        }

        var codeButton = document.createElement("button");
        codeButton.textContent = "View Code";
        codeButton.value = i;

        codeButton.onclick = function () {
          var selected = homework[currentWeek][Number(this.value)];
          var nodeSources = {
            "week14_2/file-list.html": "https://github.com/eric2626/Web-programming-live-site/blob/main/week14_2/list-files.js",
            "week14_2/grade-calculator/index.html": "https://github.com/eric2626/Web-programming-live-site/tree/main/week14_2/grade-calculator",
            "week14_2/node-lab/index.html": "https://github.com/eric2626/Web-programming-live-site/tree/main/week14_2/node-lab",
            "week14_2/portfolio.html": "https://github.com/eric2626/Portfolio/tree/main/node"
          };
          if (nodeSources[selected]) {
            window.open(nodeSources[selected], "_blank", "noopener,noreferrer");
            return;
          }
          viewCode(Number(this.value));
        };

        // Each task has its own live GitHub Pages URL once its HTML file
        // has been uploaded to this published repository.
        var siteLink = document.createElement("a");
        siteLink.className = "site-link";
        siteLink.textContent = "Open Website";
        siteLink.href = getFileURL(homework[week][i]) + (week === 13 ? "?v=3" : (homework[week][i] === "week12_1/stopwatch.html" ? "?v=2" : ""));
        siteLink.target = "_blank";
        siteLink.rel = "noopener noreferrer";
        siteLink.setAttribute("aria-label", "Open website for " + getTitle(homework[week][i]));

        card.appendChild(title);
        card.appendChild(codeButton);
        card.appendChild(siteLink);
        list.appendChild(card);
      }
    }

    function clearPreview() {
      var preview = document.getElementById("preview");

      preview.style.display = "none";
      preview.removeAttribute("srcdoc");
      preview.src = "about:blank";
    }

    function openViewer(file) {
      viewNumber++;
      clearPreview();
      currentFile = file;

      document.getElementById("viewer").style.display = "block";

      document.getElementById("homeworkTitle").textContent =
        getTitle(file);

      document.getElementById("message").textContent = "";
      document.getElementById("codeText").textContent = "";
      document.getElementById("codeBox").style.display = "block";
      document.getElementById("previewCodeButton").disabled = true;

      // The code viewer is below the task cards; scroll to it automatically.
      document.getElementById("viewer").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    function displayCode(code) {
      document.getElementById("codeText").textContent = code;
      document.getElementById("message").textContent = "";
      document.getElementById("previewCodeButton").disabled = false;
    }

    function loadCodeFrom(url) {
      return fetch(url, { cache: "no-store" }).then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.text();
      }).then(function (source) {
        // Some hosting setups return an HTML error page instead of a 404 status.
        if (/\b404\s+(Not Found|File not found)\b/i.test(source) &&
            !/function |<script|<style/i.test(source)) {
          throw new Error("404 Not Found");
        }
        return source;
      });
    }

    function viewCode(index) {
      var file = homework[currentWeek][index];
      openViewer(file);
      var thisView = viewNumber;
      var path = getFileURL(file);
      var sources;

      // Week 2–3 may still live in the original source repository.
      // Week 4–8 HTML files are in the live-site repository.
      if (currentWeek === 2 || currentWeek === 3) {
        sources = [githubURL + path, path];
      } else if (currentWeek === 4) {
        sources = [path, githubURL + path];
      } else {
        sources = [path];
      }

      document.getElementById("message").textContent = "Loading code...";

      function attempt(n) {
        if (n >= sources.length) {
          if (thisView === viewNumber) {
            document.getElementById("message").textContent =
              "HTML file not found: " + file +
              ". Upload the complete Week folder (not just index.html) " +
              "to the main branch of Web-programming-live-site.";
          }
          return;
        }

        loadCodeFrom(sources[n])
          .then(function (code) {
            if (thisView === viewNumber) {
              displayCode(code);
            }
          })
          .catch(function () {
            if (thisView === viewNumber) {
              attempt(n + 1);
            }
          });
      }

      attempt(0);
    }

    function previewCode() {
      var code = document.getElementById("codeText").textContent;

      if (code === "") {
        document.getElementById("message").textContent =
          "First, load the code using View Code.";
        return;
      }

      clearPreview();

      var preview = document.getElementById("preview");

      preview.srcdoc = code;
      preview.style.display = "block";

      document.getElementById("message").textContent =
        "Preview is shown below the code.";
    }

    function closeViewer() {
      viewNumber++;
      clearPreview();
      currentFile = "";

      document.getElementById("viewer").style.display = "none";
      document.getElementById("codeText").textContent = "";
      document.getElementById("previewCodeButton").disabled = true;
    }

    var requestedWeek = /^#week(9_2|12_1|13_2|14_1|14_2|10|11|12|13|[1-9])$/i.exec(window.location.hash);
    showWeek(requestedWeek ? (requestedWeek[1].includes("_") ? requestedWeek[1] : Number(requestedWeek[1])) : 2);
