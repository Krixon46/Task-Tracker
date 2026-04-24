function createState(initialValue, renderFn) {
    let state = initialValue;

    function getState() {
        return state;
    }

    function setState(newValue) {
        state = newValue;
        renderFn(state); // auto DOM update
    }

    return [getState, setState];
}