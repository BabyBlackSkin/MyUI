function controller($scope, $timeout) {
    const _that = this

    this.$onInit = function () {
        this.checked = []
        this.checkModels = {}
        this.query = ''
        this.allChecked = false
        this.indeterminate = false
        this.silentChecked = false
        this.defaultCheckedApplied = false
        this.syncPropsAlias()
        this.tryApplyDefaultChecked()
        this.syncCheckModels()
        this.syncHeader()
    }

    this.$onChanges = function (changes) {
        if (changes.props) {
            this.syncPropsAlias()
        }
        if (changes.data || changes.defaultChecked || changes.props) {
            this.pruneChecked()
            this.tryApplyDefaultChecked()
            this.syncCheckModels()
            this.syncHeader()
        }
    }

    this.$postLink = function () {
        $scope.$watchCollection(function () {
            return _that.checked
        }, function (newV, oldV) {
            _that.syncCheckModels()
            _that.syncHeader()
            if (_that.silentChecked || angular.isUndefined(oldV) || newV === oldV) {
                _that.silentChecked = false
                _that.emitChecked(newV || [], [], false)
                return
            }
            _that.emitChecked(newV || [], _that.diffKeys(oldV, newV || []), true)
        })

        $scope.$watch(function () {
            return _that.query
        }, function () {
            _that.syncHeader()
        })

        $timeout(function () {
            _that.emitChecked(_that.checked || [], [], false)
        })
    }

    this.clearQuery = function ($event) {
        if ($event) {
            $event.stopPropagation()
        }
        this.query = ''
    }

    this.syncPropsAlias = function () {
        const alias = this.props || {}
        this.keyProp = alias.key || 'key'
        this.labelProp = alias.label || 'label'
        this.disabledProp = alias.disabled || 'disabled'
    }

    this.getKey = function (item) {
        if (!item) {
            return item
        }
        return item[this.keyProp]
    }

    this.getLabel = function (item) {
        if (!item) {
            return ''
        }
        const label = item[this.labelProp]
        if (angular.isDefined(label) && label !== null && label !== '') {
            return label
        }
        const key = this.getKey(item)
        return angular.isDefined(key) && key !== null ? String(key) : ''
    }

    this.isItemDisabled = function (item) {
        if (this.ngDisabled) {
            return true
        }
        if (!item) {
            return false
        }
        return !!item[this.disabledProp]
    }

    this.getData = function () {
        return angular.isArray(this.data) ? this.data : []
    }

    this.getFilteredData = function () {
        const query = this.query == null ? '' : String(this.query)
        const data = this.getData()
        if (!this.filterable || query === '') {
            return data
        }
        if (angular.isFunction(this.filterMethod)) {
            return data.filter(function (item) {
                return _that.filterMethod(query, item)
            })
        }
        const lower = query.toLowerCase()
        return data.filter(function (item) {
            return String(_that.getLabel(item) || _that.getKey(item)).toLowerCase().indexOf(lower) !== -1
        })
    }

    this.getCheckableKeys = function () {
        return this.getFilteredData().filter(function (item) {
            return !_that.isItemDisabled(item)
        }).map(function (item) {
            return _that.getKey(item)
        })
    }

    this.hasNoMatch = function () {
        const query = this.query == null ? '' : String(this.query)
        return this.filterable && query !== '' && this.getFilteredData().length === 0
    }

    this.isListEmpty = function () {
        return this.getFilteredData().length === 0
    }

    this.getEmptyDescription = function () {
        return this.hasNoMatch() ? '无匹配数据' : '无数据'
    }

    this.getCheckedSummary = function () {
        const checkedLength = (this.checked || []).length
        const dataLength = this.getData().length
        const format = this.format || {}
        if (format.noChecked && format.hasChecked) {
            if (checkedLength > 0) {
                return String(format.hasChecked)
                    .replace(/\$\{checked\}/g, String(checkedLength))
                    .replace(/\$\{total\}/g, String(dataLength))
            }
            return String(format.noChecked).replace(/\$\{total\}/g, String(dataLength))
        }
        return checkedLength + '/' + dataLength
    }

    this.isHeaderDisabled = function () {
        return !!this.ngDisabled || this.getCheckableKeys().length === 0
    }

    this.syncHeader = function () {
        const checkable = this.getCheckableKeys()
        const checked = this.checked || []
        this.allChecked = checkable.length > 0 && checkable.every(function (key) {
            return checked.indexOf(key) !== -1
        })
        this.indeterminate = checked.length > 0 && checked.length < checkable.length
    }

    this.syncCheckModels = function () {
        if (!this.checkModels) {
            this.checkModels = {}
        }
        const checked = this.checked || []
        angular.forEach(this.getData(), function (item) {
            const key = _that.getKey(item)
            _that.checkModels[key] = checked.indexOf(key) !== -1
        })
    }

    this.setChecked = function (next, byUser) {
        this.silentChecked = !byUser
        this.checked = next
        this.syncCheckModels()
        this.syncHeader()
    }

    this.onHeaderClick = function () {
        if (this.isHeaderDisabled()) {
            return
        }
        this.setChecked(this.allChecked ? this.getCheckableKeys() : [], true)
    }

    this.onItemClick = function (item) {
        if (this.isItemDisabled(item)) {
            return
        }
        const key = this.getKey(item)
        const next = (this.checked || []).slice()
        const index = next.indexOf(key)
        if (index === -1) {
            next.push(key)
        } else {
            next.splice(index, 1)
        }
        this.setChecked(next, true)
    }

    this.pruneChecked = function () {
        const exist = {}
        angular.forEach(this.getData(), function (item) {
            exist[_that.getKey(item)] = true
        })
        const next = (this.checked || []).filter(function (key) {
            return exist[key]
        })
        if (next.length !== (this.checked || []).length) {
            this.setChecked(next, false)
        }
    }

    this.tryApplyDefaultChecked = function () {
        if (this.defaultCheckedApplied) {
            return
        }
        if (!angular.isArray(this.defaultChecked) || this.defaultChecked.length === 0) {
            return
        }
        if (this.getData().length === 0) {
            return
        }
        const checkable = {}
        angular.forEach(this.getData(), function (item) {
            if (!_that.isItemDisabled(item)) {
                checkable[_that.getKey(item)] = true
            }
        })
        const next = []
        angular.forEach(this.defaultChecked, function (key) {
            if (checkable[key]) {
                next.push(key)
            }
        })
        this.setChecked(next, false)
        this.defaultCheckedApplied = true
    }

    this.diffKeys = function (prev, next) {
        const changed = []
        const seen = {}
        angular.forEach([].concat(prev || [], next || []), function (key) {
            if (seen[key]) {
                return
            }
            seen[key] = true
            const inPrev = (prev || []).indexOf(key) !== -1
            const inNext = (next || []).indexOf(key) !== -1
            if (inPrev !== inNext) {
                changed.push(key)
            }
        })
        return changed
    }

    this.emitChecked = function (checked, changed, byUser) {
        if (!angular.isFunction(this.checkedChange)) {
            return
        }
        this.checkedChange({
            opt: {
                checked: (checked || []).slice(),
                changed: changed || [],
                byUser: !!byUser
            }
        })
    }
}

app.component('mobTransferPanel', {
    templateUrl: './components/transfer/panel/index.html',
    controller: controller,
    bindings: {
        data: '<?',
        title: '<?',
        filterable: '<?',
        filterPlaceholder: '<?',
        filterMethod: '<?',
        format: '<?',
        props: '<?',
        defaultChecked: '<?',
        ngDisabled: '<?',
        checkedChange: '&?'
    }
})
