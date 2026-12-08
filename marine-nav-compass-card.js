const MARINE_NAV_COMPASS_SVG = `
<svg id="marineNavCompassCard" xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 316 316">
  <defs>
    <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#465666"/>
      <stop offset="20%" stop-color="#273340"/>
      <stop offset="50%" stop-color="#334150"/>
      <stop offset="80%" stop-color="#24303b"/>
      <stop offset="100%" stop-color="#42505f"/>
    </linearGradient>

    <radialGradient id="faceGrad" cx="50%" cy="38%" r="75%">
      <stop offset="0%" stop-color="#213650"/>
      <stop offset="60%" stop-color="#13253a"/>
      <stop offset="100%" stop-color="#0b1520"/>
    </radialGradient>

    <filter id="markerShadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#000" flood-opacity="0.45"/>
    </filter>
  </defs>

  <g id="headingBezel" transform="rotate(0 150 150)">
    <circle cx="150" cy="150" r="145" fill="none" stroke="url(#rimGrad)" stroke-width="22"/>
    <circle cx="150" cy="150" r="156" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"/>
    <circle cx="150" cy="150" r="134" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="1.5"/>

    <polygon points="150,6 147,14 153,14"
      fill="rgba(215,236,255,0.9)"
      stroke="rgba(10,18,25,0.55)"
      stroke-width="0.8"/>

    <g font-family="Arial, sans-serif"
      font-weight="800"
      fill="rgba(215,236,255,0.88)"
      text-anchor="middle"
      dominant-baseline="middle">
      <text x="150" y="2" font-size="13">N</text>
      <text x="295" y="150" font-size="13">E</text>
      <text x="150" y="296" font-size="13">S</text>
      <text x="5" y="150" font-size="13">W</text>
      <text x="252" y="48" font-size="7">NE</text>
      <text x="252" y="252" font-size="7">SE</text>
      <text x="48" y="252" font-size="7">SW</text>
      <text x="48" y="48" font-size="7">NW</text>
    </g>

    <defs>
      <line id="tickBase" x1="150" y1="0" x2="150" y2="9"/>
    </defs>

    <g stroke="rgba(215,236,255,0.55)" stroke-width="1.2" stroke-linecap="round">
      <use href="#tickBase" transform="rotate(22.5 150 150)"/>
      <use href="#tickBase" transform="rotate(67.5 150 150)"/>
      <use href="#tickBase" transform="rotate(112.5 150 150)"/>
      <use href="#tickBase" transform="rotate(157.5 150 150)"/>
      <use href="#tickBase" transform="rotate(202.5 150 150)"/>
      <use href="#tickBase" transform="rotate(247.5 150 150)"/>
      <use href="#tickBase" transform="rotate(292.5 150 150)"/>
      <use href="#tickBase" transform="rotate(337.5 150 150)"/>
    </g>
  </g>

  <circle cx="150" cy="150" r="134" fill="url(#faceGrad)" stroke="rgba(180,195,210,0.20)" stroke-width="2"/>

  <path d="M 40.9 87 A 126 126 0 0 1 145.6 24.1"
    fill="none" stroke="#e04444" stroke-width="5" stroke-linecap="butt"/>

  <path d="M 154.4 24.1 A 126 126 0 0 1 259.1 87"
    fill="none" stroke="#31c95d" stroke-width="5" stroke-linecap="butt"/>

  <g stroke="rgba(225,234,242,0.78)" stroke-linecap="round"
    transform="translate(150,150) scale(1.08) translate(-150,-150)">
    <line x1="150" y1="270" x2="150" y2="254" stroke-width="2"/>
    <line x1="129.16" y1="268.18" x2="130.73" y2="259.31" stroke-width="1.2"/>
    <line x1="108.96" y1="262.76" x2="112.04" y2="254.31" stroke-width="1.2"/>
    <line x1="90" y1="253.92" x2="98" y2="240.07" stroke-width="2"/>
    <line x1="72.87" y1="241.93" x2="78.66" y2="235.03" stroke-width="1.2"/>
    <line x1="58.07" y1="226.60" x2="65.13" y2="221.46" stroke-width="1.2"/>
    <line x1="46.08" y1="210" x2="59.93" y2="202" stroke-width="2"/>
    <line x1="37.24" y1="191.04" x2="45.69" y2="187.96" stroke-width="1.2"/>
    <line x1="31.82" y1="170.84" x2="40.69" y2="169.27" stroke-width="1.2"/>
    <line x1="30" y1="150" x2="46" y2="150" stroke-width="2"/>
    <line x1="31.82" y1="129.16" x2="40.69" y2="130.73" stroke-width="1.2"/>
    <line x1="37.24" y1="108.96" x2="45.69" y2="112.04" stroke-width="1.2"/>
    <line x1="46.08" y1="90" x2="59.93" y2="98" stroke-width="2"/>
    <line x1="58.07" y1="73.40" x2="65.13" y2="78.54" stroke-width="1.2"/>
    <line x1="72.87" y1="58.07" x2="78.66" y2="64.97" stroke-width="1.2"/>
    <line x1="90" y1="46.08" x2="98" y2="59.93" stroke-width="2"/>
    <line x1="108.96" y1="37.24" x2="112.04" y2="45.69" stroke-width="1.2"/>
    <line x1="129.16" y1="31.82" x2="130.73" y2="40.69" stroke-width="1.2"/>
    <line x1="150" y1="30" x2="150" y2="46" stroke-width="2"/>
    <line x1="170.84" y1="31.82" x2="169.27" y2="40.69" stroke-width="1.2"/>
    <line x1="191.04" y1="37.24" x2="187.96" y2="45.69" stroke-width="1.2"/>
    <line x1="210" y1="46.08" x2="202" y2="59.93" stroke-width="2"/>
    <line x1="227.13" y1="58.07" x2="221.34" y2="64.97" stroke-width="1.2"/>
    <line x1="241.93" y1="73.40" x2="234.87" y2="78.54" stroke-width="1.2"/>
    <line x1="253.92" y1="90" x2="240.07" y2="98" stroke-width="2"/>
    <line x1="262.76" y1="108.96" x2="254.31" y2="112.04" stroke-width="1.2"/>
    <line x1="268.18" y1="129.16" x2="259.31" y2="130.73" stroke-width="1.2"/>
    <line x1="270" y1="150" x2="254" y2="150" stroke-width="2"/>
    <line x1="268.18" y1="170.84" x2="259.31" y2="169.27" stroke-width="1.2"/>
    <line x1="262.76" y1="191.04" x2="254.31" y2="187.96" stroke-width="1.2"/>
    <line x1="253.92" y1="210" x2="240.07" y2="202" stroke-width="2"/>
    <line x1="241.93" y1="226.60" x2="234.87" y2="221.46" stroke-width="1.2"/>
    <line x1="227.13" y1="241.93" x2="221.34" y2="235.03" stroke-width="1.2"/>
    <line x1="210" y1="253.92" x2="202" y2="240.07" stroke-width="2"/>
    <line x1="191.04" y1="262.76" x2="187.96" y2="254.31" stroke-width="1.2"/>
    <line x1="170.84" y1="268.18" x2="169.27" y2="259.31" stroke-width="1.2"/>
  </g>

  <g font-family="Arial, sans-serif" font-weight="500" font-size="8"
    fill="rgba(238,244,249,0.84)" text-anchor="middle" dominant-baseline="middle"
    transform="translate(150,150) scale(1.08) translate(-150,-150)">
    <text x="102" y="67">30</text>
    <text x="67" y="102">60</text>
    <text x="54" y="150">90</text>
    <text x="67" y="198">120</text>
    <text x="102" y="233">150</text>
    <text x="150" y="246">180</text>
    <text x="198" y="67">30</text>
    <text x="233" y="102">60</text>
    <text x="246" y="150">90</text>
    <text x="233" y="198">120</text>
    <text x="198" y="233">150</text>
  </g>

  <g id="boatShape">
    <line x1="150" y1="70" x2="150" y2="200"
      stroke="rgba(222,232,242,0.16)" stroke-width="1" stroke-linecap="round"/>
    <path d="M121 213 L122 143 C122 105, 140 68, 150 58 C160 68, 178 105, 178 143 L179 213"
      fill="none" stroke="rgba(222,232,242,0.32)" stroke-width="2.8"
      stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <g id="tideArrow" transform="rotate(0 150 150)" opacity="0.85">
    <path d="M150 127 C146 135, 141 142, 136 148 C140 147, 144 147, 147 148 L153 148 C156 147, 160 147, 164 148 C159 142, 154 135, 150 127 Z"
      fill="rgba(40,140,255,0.88)" stroke="rgba(180,220,255,0.35)" stroke-width="0.2"/>
    <rect x="147.5" y="148" width="5" height="21" rx="1.5" fill="rgba(40,140,255,0.55)"/>
    <circle cx="150" cy="150" r="2.2" fill="rgba(180,220,255,0.50)"/>
  </g>

  <text id="tideSpeedText"
    x="150" y="147"
    font-family="Arial, sans-serif"
    font-size="16"
    font-weight="600"
    fill="rgba(235,245,255,0.95)"
    text-anchor="middle"
    dominant-baseline="middle">0.0</text>

  <g font-family="Arial, sans-serif" text-anchor="middle">
    <text id="leftTopLabel" x="90" y="116" font-size="10" font-weight="500" fill="#d7ecff">NAME</text>
    <text id="leftTopValue" x="90" y="142" font-size="26" font-weight="600" fill="rgba(243,247,251,0.95)">0.0</text>
    <text id="leftBottomLabel" x="90" y="166" font-size="10" font-weight="500" fill="#d7ecff">NAME</text>
    <text id="leftBottomValue" x="90" y="192" font-size="26" font-weight="600" fill="rgba(243,247,251,0.95)">0.0</text>
  </g>

  <g font-family="Arial, sans-serif" text-anchor="middle">
    <text id="rightTopLabel" x="212" y="116" font-size="10" font-weight="500" fill="#d7ecff">NAME</text>
    <text id="rightTopValue" x="212" y="142" font-size="26" font-weight="600" fill="rgba(243,247,251,0.95)">0.0</text>
    <text id="rightBottomLabel" x="212" y="166" font-size="10" font-weight="500" fill="#d7ecff">NAME</text>
    <text id="rightBottomValue" x="212" y="192" font-size="26" font-weight="600" fill="rgba(243,247,251,0.95)">0.0</text>
  </g>

  <g font-family="Arial, sans-serif" text-anchor="middle">
    <text id="topLabel" x="150" y="88" font-size="10" font-weight="500" fill="#d7ecff">NAME</text>
    <text id="topValue" x="150" y="114" font-size="26" font-weight="600" fill="rgba(243,247,251,0.95)">0.0</text>
  </g>

  <g id="trueMarker" transform="rotate(0 150 150)" filter="url(#markerShadow)">
    <path d="M150 20 L163 40 L150 48 L137 40 Z"
      fill="#e3ebf2"
      stroke="rgba(10,18,25,0.55)"
      stroke-width="1.2"/>
    <text x="150" y="38"
      font-family="Arial, sans-serif"
      font-size="13"
      font-weight="800"
      fill="#13253a"
      text-anchor="middle"
      dominant-baseline="middle">T</text>
  </g>

  <g id="apparentMarker" transform="rotate(0 150 150)" filter="url(#markerShadow)">
    <path d="M150 23 L162 42 L150 51 L138 42 Z"
      fill="#f6a21a"
      stroke="rgba(10,18,25,0.55)"
      stroke-width="1.2"/>
    <text x="150" y="40"
      font-family="Arial, sans-serif"
      font-size="13"
      font-weight="800"
      fill="#13253a"
      text-anchor="middle"
      dominant-baseline="middle">A</text>
  </g>

  <g id="bottomBox" font-family="Arial, sans-serif" text-anchor="middle" opacity="0">
    <text id="bottomLabel" x="150" y="214" font-size="8" font-weight="500" fill="rgba(215,236,255,0.75)">NAME</text>
    <text id="bottomValue" x="150" y="234" font-size="18" font-weight="500" fill="rgba(243,247,251,0.82)">0.0</text>
  </g>

  <g id="waypointMarker" transform="rotate(0 150 150)" opacity="0" filter="url(#markerShadow)">
    <polygon points="150,6 157,13 150,20 143,13"
      fill="#ffd21f"
      stroke="rgba(10,18,25,0.75)"
      stroke-width="1"/>
    <circle cx="150" cy="13" r="1.6" fill="rgba(255,255,255,0.65)"/>
  </g>
</svg>
`;

class MarineNavCompassCard extends HTMLElement {
  constructor() {
    super();

    this.config = null;
    this._hass = null;

    this.trueCurrentAngle = null;
    this.apparentCurrentAngle = null;
    this.headingCurrentAngle = null;
    this.tideCurrentAngle = null;
    this.waypointCurrentAngle = null;

    this.lastInputSnapshot = "";
    this.lastProcessedUpdateTime = 0;
    this.updateInterval = 1000;
  }

  static getStubConfig() {
    return {
      heading_entity: "sensor.nmea_127250_heading_degrees",
      true_angle_entity: "sensor.nmea_130306_wind_angle_degrees",
      apparent_angle_entity: "sensor.apparent_wind_direction",
      current_direction_entity: "sensor.nmea_130577_set_degrees",
      current_speed_entity: "sensor.nmea_130577_drift_knots",
      waypoint_bearing_entity: "sensor.nmea_129284_bearing_position_to_destination_waypoint_degrees",

      top_label: "HDG",
      top_entity: "sensor.nmea_127250_heading_degrees",
      top_decimals: "none",

      left_top_label: "SOG",
      left_top_entity: "sensor.nmea_129026_sog_knots",
      left_top_decimals: 1,

      left_bottom_label: "TWS",
      left_bottom_entity: "sensor.nmea_130306_wind_speed_knots",
      left_bottom_decimals: 1,

      right_top_label: "AWS",
      right_top_entity: "sensor.apparent_wind_speed",
      right_top_decimals: 1,

      right_bottom_label: "STW",
      right_bottom_entity: "sensor.nmea_128259_speed_water_referenced_knots",
      right_bottom_decimals: 1,

      bottom_label: "DEPTH",
      bottom_entity: "sensor.depth_keel",
      bottom_decimals: 1,

      current_speed_decimals: 1,
      size: "100%",
      update_interval_ms: 1000,
    };
  }

  static getConfigElement() {
    return document.createElement("marine-nav-compass-card-editor");
  }

  setConfig(config) {
    this.config = {
      ...MarineNavCompassCard.getStubConfig(),
      ...config,
    };

    this.updateInterval = Number(this.config.update_interval_ms ?? 1000);

    // A bare number (e.g. 320, or "320" typed into the visual editor) means pixels.
    const size = this.config.size;
    const svgWidth =
      typeof size === "number" || /^\d+(\.\d+)?$/.test(String(size ?? "").trim())
        ? `${Number(size)}px`
        : size || "100%";

    this.innerHTML = `
      <ha-card>
        <div id="svgContainer"></div>
      </ha-card>

      <style>
        ha-card {
          background: transparent;
          box-shadow: none;
          padding: 0;
          overflow: visible;
        }

        #svgContainer {
          line-height: 0;
          text-align: center;
          overflow: visible;
        }

        svg {
          width: ${svgWidth};
          max-width: 100%;
          height: auto;
          display: block;
          margin: 0 auto;
          overflow: visible;
        }

        #trueMarker,
        #apparentMarker,
        #headingBezel,
        #tideArrow,
        #waypointMarker {
          transform-origin: 150px 150px;
          transition: transform 0.6s ease, opacity 0.4s ease;
        }

        #tideSpeedText,
        #bottomBox {
          transition: opacity 0.4s ease;
        }
      </style>
    `;

    this.querySelector("#svgContainer").innerHTML = MARINE_NAV_COMPASS_SVG;
    this.updateGauge();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this.config) return;

    const snapshot = JSON.stringify({
      heading: this.roundState(this.config.heading_entity, 1),
      trueAngle: this.roundState(this.config.true_angle_entity, 1),
      apparentAngle: this.roundState(this.config.apparent_angle_entity, 1),
      currentDirection: this.roundState(this.config.current_direction_entity, 1),
      currentSpeed: this.roundState(this.config.current_speed_entity, 2),
      waypointBearing: this.roundState(this.config.waypoint_bearing_entity, 1),
      top: this.stateSnapshot(this.config.top_entity),
      leftTop: this.stateSnapshot(this.config.left_top_entity),
      leftBottom: this.stateSnapshot(this.config.left_bottom_entity),
      rightTop: this.stateSnapshot(this.config.right_top_entity),
      rightBottom: this.stateSnapshot(this.config.right_bottom_entity),
      bottom: this.stateSnapshot(this.config.bottom_entity),
    });

    if (snapshot === this.lastInputSnapshot) return;

    const now = Date.now();
    if (
      this.lastProcessedUpdateTime &&
      now - this.lastProcessedUpdateTime < this.updateInterval
    ) {
      this.lastInputSnapshot = snapshot;
      return;
    }

    this.lastInputSnapshot = snapshot;
    this.lastProcessedUpdateTime = now;

    this.updateGauge();
  }

  roundState(entityId, decimals = 1) {
    const value = this.getNumericState(entityId);
    if (isNaN(value)) return null;

    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
  }

  stateSnapshot(entityId) {
    if (!entityId || !this._hass || !this._hass.states[entityId]) return null;
    return this._hass.states[entityId].state;
  }

  normalise360(angle) {
    let a = angle % 360;
    if (a < 0) a += 360;
    return a;
  }

  shortestDelta(current, target) {
    return ((target - current + 540) % 360) - 180;
  }

  updateContinuousAngle(current, target) {
    if (current === null || current === undefined || isNaN(current)) {
      return target;
    }

    return current + this.shortestDelta(current, target);
  }

  getNumericState(entityId) {
    if (!entityId || !this._hass || !this._hass.states[entityId]) {
      return NaN;
    }

    const state = this._hass.states[entityId].state;

    if (
      state === "unknown" ||
      state === "unavailable" ||
      state === "" ||
      state === null ||
      state === undefined
    ) {
      return NaN;
    }

    return parseFloat(state);
  }

  hasValidState(entityId) {
    if (!entityId || !this._hass || !this._hass.states[entityId]) {
      return false;
    }

    const state = this._hass.states[entityId].state;

    return !(
      state === "unknown" ||
      state === "unavailable" ||
      state === "" ||
      state === null ||
      state === undefined
    );
  }

  formatEntityValue(entityId, decimals) {
    if (!this.hasValidState(entityId)) {
      return "-";
    }

    const state = this._hass.states[entityId].state;
    const num = parseFloat(state);

    if (isNaN(num)) {
      return state;
    }

    if (decimals === "none") {
      return Math.round(num).toString();
    }

    const places = decimals ?? this.config.decimals ?? 1;
    return num.toFixed(Number(places));
  }

  updateValue(svgId, entityId, decimals) {
    const el = this.querySelector(svgId);
    if (!el) return;

    const value = this.formatEntityValue(entityId, decimals);
    if (el.textContent !== value) {
      el.textContent = value;
    }
  }

  updateLabel(svgId, label) {
    const el = this.querySelector(svgId);
    if (!el || label === undefined || label === null) return;

    if (el.textContent !== label) {
      el.textContent = label;
    }
  }

  updateGauge() {
    if (!this._hass || !this.config) return;

    const heading = this.getNumericState(this.config.heading_entity);
    const trueAngle = this.getNumericState(this.config.true_angle_entity);
    const apparentAngle = this.getNumericState(this.config.apparent_angle_entity);

    const currentDirection = this.getNumericState(this.config.current_direction_entity);
    const currentSpeed = this.getNumericState(this.config.current_speed_entity);

    const waypointBearing = this.getNumericState(this.config.waypoint_bearing_entity);

    const headingBezel = this.querySelector("#headingBezel");
    const trueMarker = this.querySelector("#trueMarker");
    const apparentMarker = this.querySelector("#apparentMarker");
    const tideArrow = this.querySelector("#tideArrow");
    const tideSpeedText = this.querySelector("#tideSpeedText");
    const waypointMarker = this.querySelector("#waypointMarker");
    const bottomBox = this.querySelector("#bottomBox");

    if (headingBezel && !isNaN(heading)) {
      const targetHeading = -this.normalise360(heading);

      this.headingCurrentAngle = this.updateContinuousAngle(
        this.headingCurrentAngle,
        targetHeading
      );

      headingBezel.style.transform = `rotate(${this.headingCurrentAngle}deg)`;
    }

    if (trueMarker) {
      if (!isNaN(trueAngle)) {
        const targetTrue = this.normalise360(trueAngle);

        this.trueCurrentAngle = this.updateContinuousAngle(
          this.trueCurrentAngle,
          targetTrue
        );

        trueMarker.style.transform = `rotate(${this.trueCurrentAngle}deg)`;
        trueMarker.style.opacity = "1";
      } else if (this.trueCurrentAngle !== null) {
        trueMarker.style.opacity = "1";
      } else {
        trueMarker.style.opacity = "0";
      }
    }

    if (apparentMarker) {
      if (!isNaN(apparentAngle)) {
        const targetApparent = this.normalise360(apparentAngle);

        this.apparentCurrentAngle = this.updateContinuousAngle(
          this.apparentCurrentAngle,
          targetApparent
        );

        apparentMarker.style.transform = `rotate(${this.apparentCurrentAngle}deg)`;
        apparentMarker.style.opacity = "1";
      } else if (this.apparentCurrentAngle !== null) {
        apparentMarker.style.opacity = "1";
      } else {
        apparentMarker.style.opacity = "0";
      }
    }

    const showTide =
      !isNaN(currentDirection) &&
      !isNaN(heading) &&
      !isNaN(currentSpeed) &&
      currentSpeed > 0.05;

    if (tideArrow) {
      if (showTide) {
        const targetTide = this.normalise360(currentDirection - heading);

        this.tideCurrentAngle = this.updateContinuousAngle(
          this.tideCurrentAngle,
          targetTide
        );

        tideArrow.style.transform = `rotate(${this.tideCurrentAngle}deg)`;
        tideArrow.style.opacity = "0.85";
      } else {
        tideArrow.style.opacity = "0";
      }
    }

    if (tideSpeedText) {
      if (showTide) {
        tideSpeedText.textContent = currentSpeed.toFixed(
          Number(this.config.current_speed_decimals ?? 1)
        );
        tideSpeedText.style.opacity = "1";
      } else {
        tideSpeedText.textContent = "";
        tideSpeedText.style.opacity = "0";
      }
    }

    if (waypointMarker) {
      if (!isNaN(waypointBearing) && !isNaN(heading)) {
        const targetWaypoint = this.normalise360(waypointBearing - heading);

        this.waypointCurrentAngle = this.updateContinuousAngle(
          this.waypointCurrentAngle,
          targetWaypoint
        );

        waypointMarker.style.transform = `rotate(${this.waypointCurrentAngle}deg)`;
        waypointMarker.style.opacity = "1";
      } else {
        waypointMarker.style.opacity = "0";
      }
    }

    this.updateValue("#topValue", this.config.top_entity, this.config.top_decimals);

    this.updateValue("#leftTopValue", this.config.left_top_entity, this.config.left_top_decimals);
    this.updateValue("#leftBottomValue", this.config.left_bottom_entity, this.config.left_bottom_decimals);
    this.updateValue("#rightTopValue", this.config.right_top_entity, this.config.right_top_decimals);
    this.updateValue("#rightBottomValue", this.config.right_bottom_entity, this.config.right_bottom_decimals);

    this.updateLabel("#topLabel", this.config.top_label);
    this.updateLabel("#leftTopLabel", this.config.left_top_label);
    this.updateLabel("#leftBottomLabel", this.config.left_bottom_label);
    this.updateLabel("#rightTopLabel", this.config.right_top_label);
    this.updateLabel("#rightBottomLabel", this.config.right_bottom_label);

    this.updateLabel("#bottomLabel", this.config.bottom_label);

    if (bottomBox) {
      if (this.hasValidState(this.config.bottom_entity)) {
        this.updateValue("#bottomValue", this.config.bottom_entity, this.config.bottom_decimals);
        bottomBox.style.opacity = "1";
      } else {
        bottomBox.style.opacity = "0";
      }
    }
  }

  getCardSize() {
    return 3;
  }
}

// ---------------------------------------------------------------------------
// Visual editor
// ---------------------------------------------------------------------------

const MNCC_DATA_BOXES = [
  { key: "top", title: "Top box", icon: "mdi:arrow-up-bold-box-outline" },
  { key: "left_top", title: "Left upper box", icon: "mdi:arrow-left-bold-box-outline" },
  { key: "left_bottom", title: "Left lower box", icon: "mdi:arrow-left-bold-box-outline" },
  { key: "right_top", title: "Right upper box", icon: "mdi:arrow-right-bold-box-outline" },
  { key: "right_bottom", title: "Right lower box", icon: "mdi:arrow-right-bold-box-outline" },
  { key: "bottom", title: "Bottom box", icon: "mdi:arrow-down-bold-box-outline" },
];

const MNCC_FIELD_LABELS = {
  heading_entity: "Heading",
  true_angle_entity: "True wind angle",
  apparent_angle_entity: "Apparent wind angle",
  waypoint_bearing_entity: "Bearing to waypoint",
  current_direction_entity: "Current set (direction)",
  current_speed_entity: "Current drift (speed)",
  current_speed_decimals: "Drift decimal places",
  size: "Size",
  update_interval_ms: "Update interval",
};

const MNCC_FIELD_HELPERS = {
  heading_entity: "Vessel heading in degrees (true or magnetic). Rotates the compass bezel.",
  true_angle_entity: "Degrees relative to the bow. Drives the T marker.",
  apparent_angle_entity: "Degrees relative to the bow. Drives the A marker.",
  waypoint_bearing_entity: "Degrees. Shows the yellow waypoint diamond while a value is available.",
  current_direction_entity: "Direction the current is flowing towards, in degrees.",
  current_speed_entity: "Knots. The tide arrow hides when drift is below 0.05 kn.",
  bottom_entity: "The bottom box is only shown while this entity has a value.",
  size: "Card width as CSS, e.g. 100% or 320px. A plain number is treated as pixels.",
  update_interval_ms: "Minimum time between redraws. Raise it to save CPU on slow displays.",
};

const MNCC_DECIMALS_SELECTOR = { number: { min: 0, max: 4, step: 1, mode: "box" } };

// Make sure HA's <ha-form> is loaded. It is lazy-loaded by the frontend, so a
// custom editor can be created before any built-in editor has pulled it in.
const mnccEnsureHaForm = async () => {
  if (customElements.get("ha-form")) return;
  try {
    if (!customElements.get("hui-button-card") && window.loadCardHelpers) {
      const helpers = await window.loadCardHelpers();
      await helpers.createCardElement({ type: "button" });
    }
    await customElements.get("hui-button-card")?.getConfigElement?.();
  } catch (_err) {
    // Nothing else to try: the form upgrades as soon as HA defines ha-form.
  }
};

const mnccIsEmpty = (value) => value === undefined || value === null || value === "";

class MarineNavCompassCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = null;
    this._hass = null;
    this._form = null;
    this._shown = {};
    this._schema = null;
    this._schemaKey = "";
  }

  setConfig(config) {
    this._config = { ...config };
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    // HA sets hass on every state change, which for NMEA data is several times
    // a second. Only pass it on: rebuilding the form here closes open pickers.
    if (this._form) {
      this._form.hass = hass;
    } else {
      this._update();
    }
  }

  _update() {
    if (!this._config) return;

    if (!this._form) {
      this._createForm();
    }

    this._shown = this._displayValues();
    this._form.schema = this._buildSchema(this._shown);
    this._form.data = this._formData(this._shown);
    if (this._hass) {
      this._form.hass = this._hass;
    }
  }

  _createForm() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = `
      ha-form {
        display: block;
      }
    `;

    this._form = document.createElement("ha-form");
    this._form.computeLabel = (schema) => this._computeLabel(schema);
    this._form.computeHelper = (schema) => MNCC_FIELD_HELPERS[schema.name];
    this._form.addEventListener("value-changed", (ev) => this._valueChanged(ev));

    root.append(style, this._form);
    mnccEnsureHaForm();
  }

  // What the card will actually use: the card fills missing keys from
  // getStubConfig(), so the editor shows the same values.
  _displayValues() {
    const shown = {
      ...MarineNavCompassCard.getStubConfig(),
      ...this._config,
    };

    for (const key of Object.keys(shown)) {
      // "none" renders as a whole number, same as 0 decimal places.
      if (key.endsWith("_decimals") && shown[key] === "none") {
        shown[key] = 0;
      }
    }

    if (typeof shown.size === "number") {
      shown.size = String(shown.size);
    }

    return shown;
  }

  _boxTitle(box, shown) {
    const label = shown[`${box.key}_label`];
    return mnccIsEmpty(label) ? box.title : `${box.title} · ${label}`;
  }

  _buildSchema(shown) {
    // Section titles include the box label, so only rebuild when one changes.
    const schemaKey = MNCC_DATA_BOXES.map((box) => this._boxTitle(box, shown)).join("|");
    if (this._schema && schemaKey === this._schemaKey) {
      return this._schema;
    }
    this._schemaKey = schemaKey;

    this._schema = [
      {
        name: "compass",
        type: "expandable",
        title: "Compass",
        icon: "mdi:compass-outline",
        expanded: true,
        schema: [
          { name: "heading_entity", selector: { entity: {} } },
          { name: "true_angle_entity", selector: { entity: {} } },
          { name: "apparent_angle_entity", selector: { entity: {} } },
          { name: "waypoint_bearing_entity", selector: { entity: {} } },
        ],
      },
      {
        name: "current",
        type: "expandable",
        title: "Tide / current",
        icon: "mdi:waves-arrow-right",
        schema: [
          { name: "current_direction_entity", selector: { entity: {} } },
          { name: "current_speed_entity", selector: { entity: {} } },
          { name: "current_speed_decimals", selector: MNCC_DECIMALS_SELECTOR },
        ],
      },
      ...MNCC_DATA_BOXES.map((box) => ({
        name: box.key,
        type: "expandable",
        title: this._boxTitle(box, shown),
        icon: box.icon,
        schema: [
          { name: `${box.key}_entity`, selector: { entity: {} } },
          {
            name: "",
            type: "grid",
            schema: [
              { name: `${box.key}_label`, selector: { text: {} } },
              { name: `${box.key}_decimals`, selector: MNCC_DECIMALS_SELECTOR },
            ],
          },
        ],
      })),
      {
        name: "display",
        type: "expandable",
        title: "Display",
        icon: "mdi:tune-variant",
        schema: [
          { name: "size", selector: { text: {} } },
          {
            name: "update_interval_ms",
            selector: {
              number: { min: 0, max: 10000, step: 1, mode: "box", unit_of_measurement: "ms" },
            },
          },
        ],
      },
    ];

    return this._schema;
  }

  _fieldNames(schema) {
    return schema.flatMap((item) => (item.schema ? this._fieldNames(item.schema) : [item.name]));
  }

  // ha-form stores each expandable section under its name; the card config is
  // flat. (The expandable "flatten" option would avoid this, but needs HA 2024.8+.)
  _formData(shown) {
    const data = {};
    for (const section of this._schema) {
      data[section.name] = {};
      for (const name of this._fieldNames(section.schema)) {
        data[section.name][name] = shown[name];
      }
    }
    return data;
  }

  _computeLabel(schema) {
    if (MNCC_FIELD_LABELS[schema.name]) return MNCC_FIELD_LABELS[schema.name];
    if (schema.name.endsWith("_entity")) return "Entity";
    if (schema.name.endsWith("_label")) return "Label";
    if (schema.name.endsWith("_decimals")) return "Decimal places";
    return schema.name.replaceAll("_", " ");
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    if (!this._config) return;

    const values = Object.assign({}, ...Object.values(ev.detail.value || {}));
    const config = { ...this._config };
    let changed = false;

    // Write only what the user changed, so a hand-written YAML config is not
    // filled up with every default.
    for (const [key, value] of Object.entries(values)) {
      const previous = this._shown[key];
      if (value === previous || (mnccIsEmpty(value) && mnccIsEmpty(previous))) continue;
      changed = true;

      if (!mnccIsEmpty(value)) {
        config[key] = value;
      } else if (key.endsWith("_entity") || key.endsWith("_label")) {
        // Keep an explicit empty value: removing the key would bring the
        // card's default entity or label back.
        config[key] = "";
      } else {
        delete config[key];
      }
    }

    if (!changed) return;

    this._config = config;
    this._update();

    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config },
        bubbles: true,
        composed: true,
      })
    );
  }
}

if (!customElements.get("marine-nav-compass-card")) {
  customElements.define("marine-nav-compass-card", MarineNavCompassCard);
}

if (!customElements.get("marine-nav-compass-card-editor")) {
  customElements.define("marine-nav-compass-card-editor", MarineNavCompassCardEditor);
}

// List the card in the dashboard "Add card" picker.
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "marine-nav-compass-card")) {
  window.customCards.push({
    type: "marine-nav-compass-card",
    name: "Marine Nav Compass Card",
    description:
      "Rotating heading compass with wind, tide and waypoint markers and six configurable data boxes.",
    preview: true,
    documentationURL: "https://github.com/OpenMarineSystems/marine-nav-compass-card",
  });
}

console.info(
  "%cMARINE-NAV-COMPASS-CARD% v0.9.2-safe",
  "color: #1e90ff; font-weight: bold;"
);
