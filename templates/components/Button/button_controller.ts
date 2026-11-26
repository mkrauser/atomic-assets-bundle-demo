import {Controller} from '@hotwired/stimulus'

export default class ButtonController extends Controller<HTMLButtonElement> {
    static targets = ['icon', 'label']

    declare readonly iconTarget: SVGElement
    declare readonly labelTarget: HTMLElement

    declare readonly hasIconTarget: boolean

    private count = 0

    increment() {
        this.count += 1
        this.labelTarget.textContent = `I've been clicked ${this.count} ${this.count === 1 ? 'time' : 'times'}`

        if(this.hasIconTarget) {
            this.iconTarget.style.transform = `rotate(${this.count * 15}deg)`
        }
    }
}
