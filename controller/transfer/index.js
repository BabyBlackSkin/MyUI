app.controller('TransferCtrl', ['$scope', function ($scope) {
    function generateData() {
        const data = []
        for (let i = 1; i <= 15; i++) {
            data.push({
                key: i,
                label: '选项 ' + i,
                disabled: i % 4 === 0
            })
        }
        return data
    }

    $scope.basicData = generateData()
    $scope.basicValue = []

    $scope.filterData = generateData()
    $scope.filterValue = []

    $scope.customFilterData = [
        {key: 0, label: 'California', initial: 'CA'},
        {key: 1, label: 'Illinois', initial: 'IL'},
        {key: 2, label: 'Maryland', initial: 'MD'},
        {key: 3, label: 'Texas', initial: 'TX'},
        {key: 4, label: 'Florida', initial: 'FL'},
        {key: 5, label: 'Colorado', initial: 'CO'},
        {key: 6, label: 'Connecticut', initial: 'CT'}
    ]
    $scope.customFilterValue = []
    $scope.filterMethod = function (query, item) {
        return String(item.initial).toLowerCase().indexOf(String(query).toLowerCase()) !== -1
    }

    $scope.customData = generateData()
    $scope.customValue = [1]
    $scope.customTitles = ['源列表', '目标列表']
    $scope.customButtonTexts = ['到左边', '到右边']
    $scope.customFormat = {
        noChecked: '${total}',
        hasChecked: '${checked}/${total}'
    }
    $scope.leftDefaultChecked = [2, 3]
    $scope.rightDefaultChecked = [1]
    $scope.changeLogs = []
    $scope.onCustomChange = function (opt) {
        $scope.changeLogs.unshift({
            value: (opt.value || []).join(', '),
            direction: opt.direction,
            movedKeys: (opt.movedKeys || []).join(', ')
        })
        if ($scope.changeLogs.length > 5) {
            $scope.changeLogs.length = 5
        }
    }

    $scope.aliasData = []
    for (let i = 1; i <= 15; i++) {
        $scope.aliasData.push({
            value: i,
            desc: '选项 ' + i,
            disabled: i % 4 === 0
        })
    }
    $scope.aliasValue = []
    $scope.aliasProps = {
        key: 'value',
        label: 'desc',
        disabled: 'disabled'
    }

    $scope.orderData = generateData()
    $scope.orderValue = []
    $scope.targetOrder = 'push'

    $scope.disabledData = generateData()
    $scope.disabledValue = [1, 2]
    $scope.transferDisabled = true
}])
