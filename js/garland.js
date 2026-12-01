(function () {
  const style = document.createElement('style');
  style.textContent = `
    /* Сдвигаем контент страницы вниз, чтобы гирлянда не перекрывала панель */
    body {
      padding-top: 32px !important;
    }

    .b-page_newyear {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 36px;
      overflow: hidden;
      pointer-events: none;
      z-index: 9999;
      display: flex;
      justify-content: space-between;
      padding: 0 15px;
      background: rgba(11, 26, 58, 0.4); /* лёгкая подложка под провод */
    }

    /* Сплошной аккуратный провод по всей ширине */
    .b-page_newyear::before {
      content: "";
      position: absolute;
      top: 4px;
      left: 0;
      width: 100%;
      height: 2px;
      background: #1a1a1a;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }

    .garland-bulb {
      position: relative;
      width: 10px;
      height: 18px;
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      margin-top: 8px;
      animation: garland-glow 1.5s infinite alternate;
    }

    /* Цоколь лампочки */
    .garland-bulb::after {
      content: "";
      position: absolute;
      top: -4px;
      left: 2px;
      width: 6px;
      height: 5px;
      background: #222;
      border-radius: 1px;
    }

    .garland-red {
      background: #ff3b3b;
      box-shadow: 0 3px 12px 2px rgba(255, 59, 59, 0.8);
      animation-delay: 0s;
    }

    .garland-yellow {
      background: #ffea00;
      box-shadow: 0 3px 12px 2px rgba(255, 234, 0, 0.8);
      animation-delay: 0.4s;
    }

    .garland-green {
      background: #00e676;
      box-shadow: 0 3px 12px 2px rgba(0, 230, 118, 0.8);
      animation-delay: 0.8s;
    }

    .garland-blue {
      background: #00b0ff;
      box-shadow: 0 3px 12px 2px rgba(0, 176, 255, 0.8);
      animation-delay: 1.2s;
    }

    @keyframes garland-glow {
      0% {
        opacity: 0.35;
        filter: brightness(0.7);
      }
      100% {
        opacity: 1;
        filter: brightness(1.3);
      }
    }
  `;
  document.head.appendChild(style);

  function initGarland() {
    if (document.querySelector('.b-page_newyear')) return;

    const container = document.createElement('div');
    container.className = 'b-page_newyear';

    const colors = ['garland-red', 'garland-yellow', 'garland-green', 'garland-blue'];
    const count = Math.floor(window.innerWidth / 40);

    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('div');
      bulb.className = `garland-bulb ${colors[i % colors.length]}`;
      container.appendChild(bulb);
    }

    document.body.appendChild(container);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGarland);
  } else {
    initGarland();
  }
})();
