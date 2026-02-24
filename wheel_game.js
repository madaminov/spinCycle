class WheelGame {
  constructor() {
    this.wheel = document.getElementById('wheel');
    this.spinBtn = document.getElementById('spin');
    this.segmentInfoEl = document.getElementById('segment-info');

    this.currentRotation = 0;
    this.SEGMENT_COUNT = 8;

    this.gifts = [
      'Одно бесплатное занятие в группе «Нейро Малыш и мама»',
      'Одно бесплатное занятие в одной из наших студий - на Ваш выбор',
      'Одно бесплатное занятие по Нейро англ. языку',
      'Один бесплатный сеанс в соляной пещере (взрослый + ребенок)',
      'Одно бесплатное занятие «Нейро Шаг»',
      'Одно бесплатное занятие «Я Звезда»',
      'Одно бесплатное занятие «Нейро Каллиграфия»',
      'Один бесплатный мастер-класс на Ваш выбор',
    ];

    this.init();
  }

  init() {
    this.bindEvents();
  }

  // кликы
  bindEvents() {
    this.spinBtn.addEventListener('click', () => this.spin());
  }
  //крутим колесо
  spin() {
    if (this.spinBtn.disabled) return;

    this.spinBtn.disabled = true;
    this.visibleElement(false);

    const extraRotation = 360 * (3 + Math.random() * 3) + 18;
    this.currentRotation += extraRotation;

    this.wheel.style.transform = `rotate(${this.currentRotation}deg)`;
    this.wheel.addEventListener('transitionend', this.onSpinEnd.bind(this));
  }

  getSegmentUnderPointer() {
    const angle = (((180 + this.currentRotation) % 360) + 360) % 360;
    const segmentIndex = Math.floor(angle / 45) % this.SEGMENT_COUNT;
    return segmentIndex;
  }

  showSegmentInfo(index) {
    this.setText(this.gifts[index]);
    this.visibleElement(true);
    this.buttonText();
  }

  setText(text) {
    this.segmentInfoEl.innerHTML =
      '<h3>Поздравляем!</h3><p>Вы выиграли:<br/> <b>' + text + '</b></p>';
  }

  onSpinEnd() {
    this.spinBtn.disabled = false;
    const index = this.getSegmentUnderPointer();
    this.showSegmentInfo(index);
    this.wheel.removeEventListener('transitionend', this.onSpinEnd);
  }

  //показать или прятать форму и подарок
  visibleElement(visible = false) {
    if (visible) {
      this.segmentInfoEl.classList.add('visible');
    } else {
      this.segmentInfoEl.classList.remove('visible');
    }
  }

  buttonText() {
    setTimeout(() => {
      if (this.spinBtn.disabled) {
        this.spinBtn.textContent = 'Поздравляем!';
      } else {
        this.spinBtn.textContent = 'Хочу приз!';
      }
    }, 100);
  }
}
document.addEventListener('DOMContentLoaded', () => {
  new WheelGame();
});
