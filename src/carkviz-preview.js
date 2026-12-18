// The paint, window trim and rim coordinates follow the banner's 1536 × 1024 photograph.
const photoSize = { width: 1536, height: 1024 };

const body = [
  'M150 697Q145 641 152 611Q154 592 178 556L181 528Q183 508 207 497Q280 435 368 410Q449 393 540 386Q582 337 633 287Q683 243 725 234Q850 212 979 211Q1062 208 1114 218Q1232 213 1328 312Q1344 331 1363 350Q1384 369 1396 374Q1415 396 1428 425Q1449 460 1449 502L1443 565L1418 680Q1429 618 1421 527Q1413 492 1393 484Q1371 477 1357 539Q1344 578 1336 648L1328 673Q1287 693 1224 711L1041 758Q1052 690 1046 630Q1040 569 1015 534Q1001 518 980 519Q946 514 927 580Q915 612 909 648Q898 674 890 739L882 798Q848 810 777 809L270 781Q198 781 177 769Q153 759 150 697Z',
  'M519 380Q512 366 520 351Q533 343 552 341L568 339Q576 341 577 348L557 375L541 387Z',
];

const windows = [
  'M537 388Q597 318 681 257Q714 244 748 243Q901 233 1079 243L1036 388L813 385Z',
  'M1062 411Q1067 351 1081 290Q1097 235 1149 234Q1230 233 1283 276Q1332 313 1347 378L1210 391Z',
];

const grilleOutline = 'M263 542Q270 520 302 514Q357 508 403 516Q420 517 430 531Q445 516 472 516L575 517Q615 519 637 543Q648 571 630 595Q605 633 565 635L470 635Q436 633 430 611Q420 633 392 633L306 628Q272 618 266 589Z';
const grilleOpenings = [
  'M276 548Q284 529 312 528L396 529Q416 530 421 546L420 599Q419 620 390 622L311 617Q285 607 277 583Z',
  'M440 548Q448 530 475 529L570 529Q605 531 622 548Q632 572 617 595Q597 619 559 622L470 622Q441 621 439 601Z',
];

const bodyCutouts = [
  ...windows,
  grilleOutline,
  'M175 560L180 528Q184 511 200 501Q222 520 264 534L267 581L224 578Q193 573 175 560Z',
  'M627 597L636 543Q701 531 797 506Q859 491 906 511Q905 544 877 563Q857 578 824 582L744 588Q677 594 627 597Z',
  'M152 633Q159 633 182 648L210 661L239 744Q213 763 172 750Q157 745 155 722Z',
  'M242 675Q428 685 639 688L605 754Q590 782 552 782L304 771Q258 768 246 715Z',
  'M657 767Q683 702 706 678Q724 661 807 652Q840 646 843 663L848 749Q852 768 823 778Q717 787 657 767Z',
  'M433 499Q439 487 454 483Q468 478 477 484Q483 495 470 503Q447 518 433 507Z',
  'M909 217Q983 207 1075 215L1107 220Q1024 227 941 222Z',
  'M1406 393Q1424 399 1430 429L1432 447Q1413 429 1406 393Z',
];

const mirrorCap = 'M1101 366Q1103 346 1132 339Q1156 335 1196 340Q1215 344 1212 359L1210 366Q1178 364 1130 373L1103 377Z';
const windowTrim = [
  'M1062 411Q1067 351 1081 290Q1097 235 1149 234Q1230 233 1283 276Q1332 313 1347 378L1210 391Z',
  'M1065 386Q1159 380 1241 378L1342 373L1348 380L1206 391L1066 414Z',
];
const windowGlass = 'M1069 396Q1075 345 1089 291Q1104 241 1150 241Q1227 239 1278 281Q1326 315 1338 374L1207 385L1072 401Z';

const wheelPositions = [
  // Each transform maps a circular rim to the face of the original tire.
  [68, 1, -6, 124, 967, 705],
  [33, -1, 4, 92, 1384, 616],
];
const darkChrome = [25, 26, 28];

function maskContext(width, height) {
  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const context = mask.getContext('2d');
  context.scale(width / photoSize.width, height / photoSize.height);
  return context;
}

function fillMask(context, shapes, operation = 'source-over') {
  context.globalCompositeOperation = operation;
  for (const shape of shapes) context.fill(new Path2D(shape));
}

function makeMasks(width, height) {
  const paint = maskContext(width, height);
  fillMask(paint, body);
  fillMask(paint, bodyCutouts, 'destination-out');
  fillMask(paint, [mirrorCap]);

  const chrome = maskContext(width, height);
  fillMask(chrome, [grilleOutline, ...windowTrim]);
  fillMask(chrome, [...grilleOpenings, windowGlass, mirrorCap], 'destination-out');

  return {
    paint: paint.getImageData(0, 0, width, height).data,
    chrome: chrome.getImageData(0, 0, width, height).data,
  };
}

function drawWheels(context, texture, width, height) {
  context.save();
  context.scale(width / photoSize.width, height / photoSize.height);
  for (const position of wheelPositions) {
    context.save();
    context.transform(...position);
    context.clip(new Path2D('M1 0A1 1 0 1 1 -1 0A1 1 0 1 1 1 0Z'));
    context.drawImage(texture, -1, -1, 2, 2);
    const lighting = context.createLinearGradient(0, -1, 0, 1);
    lighting.addColorStop(0, 'rgb(0 0 0 / .24)');
    lighting.addColorStop(.5, 'rgb(0 0 0 / .03)');
    lighting.addColorStop(1, 'rgb(0 0 0 / .13)');
    context.fillStyle = lighting;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  }
  context.restore();
}

function preparePreview(photo, canvas) {
  const width = canvas.width = photo.naturalWidth;
  const height = canvas.height = photo.naturalHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Car preview canvas is unavailable');

  context.drawImage(photo, 0, 0, width, height);
  const original = context.getImageData(0, 0, width, height);
  const output = context.createImageData(width, height);
  const masks = makeMasks(width, height);

  return (paintColor, dechrome, wheels) => {
    output.data.set(original.data);
    for (let index = 0; index < output.data.length; index += 4) {
      const useChrome = dechrome && masks.chrome[index + 3] > 0;
      const color = useChrome ? darkChrome : paintColor;
      const mask = useChrome ? masks.chrome : masks.paint;
      if (!color || !mask[index + 3]) continue;
      const light = original.data[index] * .213 + original.data[index + 1] * .715 + original.data[index + 2] * .072;
      const shade = light / 222;
      const reflection = Math.max(0, (light - 205) * (useChrome ? .32 : .85));
      const strength = mask[index + 3] / 255 * (useChrome ? .94 : .9);
      for (let channel = 0; channel < 3; channel++) {
        const tinted = color[channel] * shade + reflection;
        output.data[index + channel] = original.data[index + channel] * (1 - strength) + tinted * strength;
      }
    }
    context.putImageData(output, 0, 0);
    if (wheels) drawWheels(context, wheels, width, height);
  };
}

const banner = document.querySelector('[data-carkviz-preview]');
if (banner) {
  const photo = banner.querySelector('.carkviz-banner-car img');
  const canvas = banner.querySelector('canvas');
  const message = banner.querySelector('.carkviz-banner-message');
  const dechrome = banner.querySelector('[name="dechrome"]');
  let preview;
  let revision = 0;

  async function renderPreview() {
    const request = ++revision;
    const paint = banner.querySelector('[name="body-color"]:checked').value;
    const choice = banner.querySelector('[name="wheels"]:checked');
    const chrome = dechrome.checked;
    const wheels = choice.value === 'silver' ? null : choice.nextElementSibling;
    const paintColor = paint === 'white' ? null : paint.slice(1).match(/../g).map(channel => parseInt(channel, 16));
    message.hidden = true;

    if (!paintColor && !chrome && !wheels) {
      canvas.hidden = true;
      return;
    }

    try {
      if (!preview) await photo.decode();
      if (wheels && !wheels.naturalWidth) await wheels.decode();
      if (request !== revision) return;
      preview ??= preparePreview(photo, canvas);
      preview(paintColor, chrome, wheels);
      canvas.hidden = false;
    } catch {
      if (request !== revision) return;
      canvas.hidden = true;
      message.textContent = 'Не удалось показать изменения. Попробуйте ещё раз.';
      message.hidden = false;
    }
  }

  banner.addEventListener('change', renderPreview);
  window.addEventListener('pageshow', renderPreview);
}
