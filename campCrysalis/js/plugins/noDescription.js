(function() {
    const _Scene_Battle_createHelpWindow = Scene_Battle.prototype.createHelpWindow;
    Scene_Battle.prototype.createHelpWindow = function() {
        _Scene_Battle_createHelpWindow.call(this);
        this._helpWindow.alpha = 0; // Makes the window fully transparent
    };
})();