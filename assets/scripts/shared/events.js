export class CategoryChangedEvent extends CustomEvent {
    static eventName = "categoryChanged"

    constructor(eventInitDict) {
        super(CategoryChangedEvent.eventName, eventInitDict);
    }
}