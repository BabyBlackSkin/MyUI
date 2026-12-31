function controller($scope, $attrs, $timeout, attrHelp) {
    const _that = this

    this.$onInit = function () {
        attrHelp.abbAttrsTransfer(this, ['filterable'], $attrs)
        this.leftChecked = []
        this.rightChecked = []
        this.sourceData = []
        this.targetData = []
        this.syncAlias()
        this.syncTexts()
        this.rebuildLists()
    }

    this.$onChanges = function (changes) {
        if (changes.props) {
            this.syncAlias()
        }
        if (changes.titles || changes.buttonTexts || changes.filterPlaceholder) {
            this.syncTexts()
        }
        if (changes.data || changes.props || changes.targetOrder) {
            this.rebuildLists()
        }
    }

    this.$postLink = function () {
        $scope.$watch(function () {
            return _that.ngModel
        }, function () {
            _that.rebuildLists()
        }, true)
    }

    this.syncAlias = function () {
        const alias = this.props || {}
        this.keyProp = alias.key || 'key'
        this.labelProp = alias.label || 'label'
        this.disabledProp = alias.disabled || 'disabled'
    }

    this.syncTexts = function () {
        this.leftTitle = (this.titles && this.titles[0]) || '列表 1'
        this.rightTitle = (this.titles && this.titles[1]) || '列表 2'
        this.resolvedFilterPlaceholder = this.filterPlaceholder || '请输入搜索内容'
        this.leftButtonText = this.buttonTexts && this.buttonTexts.length === 2 ? this.buttonTexts[0] : ''
        this.rightButtonText = this.buttonTexts && this.buttonTexts.length === 2 ? this.buttonTexts[1] : ''
        this.hasButtonTexts = !!(this.buttonTexts && this.buttonTexts.length === 2)
    }

    this.getKey = function (item) {
        return item ? item[this.keyProp] : item
    }

    this.isDisabledItem = function (item) {
        return !!(item && item[this.disabledProp])
    }

    this.getModelKeys = function () {
        return angular.isArray(this.ngModel) ? this.ngModel.slice() : []
    }

    this.getData = function () {
        return angular.isArray(this.data) ? this.data : []
    }

    this.rebuildLists = function () {
        const modelKeys = this.getModelKeys()
        const selected = {}
        angular.forEach(modelKeys, function (key) {
            selected[key] = true
        })

        const source = []
        const dataMap = {}
        angular.forEach(this.getData(), function (item) {
            const key = _that.getKey(item)
            dataMap[key] = item
            if (!selected[key]) {
                source.push(item)
            }
        })

        let target
        const order = this.targetOrder || 'original'
        if (order === 'original') {
            target = this.getData().filter(function (item) {
                return selected[_that.getKey(item)]
            })
        } else {
            target = []
            angular.forEach(modelKeys, function (key) {
                if (dataMap[key]) {
                    target.push(dataMap[key])
                }
            })
        }

        this.sourceData = source
        this.targetData = target
    }

    this.getMovableKeys = function (direction) {
        const checked = direction === 'right' ? this.leftChecked : this.rightChecked
        const panelData = direction === 'right' ? this.sourceData : this.targetData
        const exist = {}
        angular.forEach(panelData || [], function (item) {
            if (!_that.isDisabledItem(item)) {
                exist[_that.getKey(item)] = true
            }
        })
        return (checked || []).filter(function (key) {
            return exist[key]
        })
    }

    this.canMove = function (direction) {
        return !this.ngDisabled && this.getMovableKeys(direction).length > 0
    }

    this.moveTo = function (direction) {
        if (!this.canMove(direction)) {
            return
        }
        const movedKeys = this.getMovableKeys(direction)
        if (movedKeys.length === 0) {
            return
        }
        const movedSet = {}
        angular.forEach(movedKeys, function (key) {
            movedSet[key] = true
        })

        let next
        if (direction === 'left') {
            next = this.getModelKeys().filter(function (key) {
                return !movedSet[key]
            })
        } else {
            next = this.getModelKeys()
            const appending = []
            angular.forEach(this.getData(), function (item) {
                const key = _that.getKey(item)
                if (movedSet[key] && next.indexOf(key) === -1) {
                    appending.push(key)
                }
            })
            const order = this.targetOrder || 'original'
            if (order === 'unshift') {
                next = appending.concat(next)
            } else {
                next = next.concat(appending)
            }
            if (order === 'original') {
                next = this.mergeOriginalOrder(next)
            }
        }

        this.ngModel = next
        this.rebuildLists()
        this.emitChange(next, direction, movedKeys)
    }

    this.mergeOriginalOrder = function (keys) {
        const selected = {}
        angular.forEach(keys, function (key) {
            selected[key] = true
        })
        const inData = []
        const dataKeys = {}
        angular.forEach(this.getData(), function (item) {
            const key = _that.getKey(item)
            dataKeys[key] = true
            if (selected[key]) {
                inData.push(key)
            }
        })
        const ghosts = keys.filter(function (key) {
            return !dataKeys[key]
        })
        return inData.concat(ghosts)
    }

    this.onLeftCheckedChange = function (opt) {
        this.leftChecked = opt && opt.checked ? opt.checked.slice() : []
        this.emitCheckChange('left', opt)
    }

    this.onRightCheckedChange = function (opt) {
        this.rightChecked = opt && opt.checked ? opt.checked.slice() : []
        this.emitCheckChange('right', opt)
    }

    this.emitChange = function (value, direction, movedKeys) {
        if (!angular.isFunction(this.change)) {
            return
        }
        $timeout(function () {
            _that.change({
                opt: {
                    value: value,
                    direction: direction,
                    movedKeys: movedKeys,
                    attachment: _that.attachment
                }
            })
        })
    }

    this.emitCheckChange = function (side, opt) {
        if (!opt || !opt.byUser) {
            return
        }
        const handler = side === 'left' ? this.leftCheckChange : this.rightCheckChange
        if (!angular.isFunction(handler)) {
            return
        }
        $timeout(function () {
            handler({
                opt: {
                    checked: (opt.checked || []).slice(),
                    changed: opt.changed || [],
                    attachment: _that.attachment
                }
            })
        })
    }
}

app.component('mobTransfer', {
    templateUrl: './components/transfer/index.html',
    controller: controller,
    bindings: {
        ngModel: '=?',
        data: '<?',
        filterable: '<?',
        filterPlaceholder: '<?',
        filterMethod: '<?',
        targetOrder: '<?',
        titles: '<?',
        buttonTexts: '<?',
        format: '<?',
        props: '<?',
        leftDefaultChecked: '<?',
        rightDefaultChecked: '<?',
        ngDisabled: '<?',
        attachment: '<?',
        change: '&?',
        leftCheckChange: '&?',
        rightCheckChange: '&?'
    }
})
