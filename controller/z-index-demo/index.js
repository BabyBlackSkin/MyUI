angular.module('mobApp')
    .controller('ZIndexDemoCtrl', ['$scope', 'zIndexManager', 'Z_INDEX_LEVELS', function ($scope, manager, levels) {
        $scope.zIndexLevels = levels;
        $scope.layers = [
            {type: 'MESSAGE', label: '消息', position: 'corner'},
            {type: 'NOTIFICATION', label: '通知', position: 'corner'},
            {type: 'DIALOG', label: '对话框', position: 'center', modal: true},
            {type: 'DRAWER', label: '抽屉', position: 'drawer', modal: true},
            {type: 'TOOLTIP', label: '工具提示', position: 'hint'},
            {type: 'LOADING', label: '加载', position: 'center', modal: true}
        ];

        // 每个演示浮层只持有一个注册 ID，清理时不影响其他页面和全局组件。
        const opened = [];
        $scope.layers.forEach(layer => {
            layer.id = 'z-demo-' + $scope.$id + '-' + layer.type;
        });

        function updateStats() {
            const instances = manager.getActiveInstances();
            $scope.maxZIndex = manager.getMaxZIndex();
            $scope.activeInstances = instances;
            $scope.messageInstances = instances.filter(item => item.type === 'MESSAGE');
            $scope.dialogInstances = instances.filter(item => item.type === 'DIALOG');
            $scope.overlayZIndex = opened.reduce((max, layer) =>
                layer.modal ? Math.max(max, layer.zIndex - 1) : max, 0);
        }

        $scope.showLayer = function (layer) {
            if (layer.zIndex) {
                opened.splice(opened.indexOf(layer), 1);
                layer.zIndex = manager.bringToFront(layer.id);
            } else {
                layer.zIndex = manager.register(layer.type, layer.id, null);
            }
            opened.push(layer);
            updateStats();
        };

        $scope.hideLayer = function (layer) {
            if (!layer.zIndex) return;
            manager.unregister(layer.id);
            opened.splice(opened.indexOf(layer), 1);
            layer.zIndex = 0;
            updateStats();
        };

        $scope.bringTopToFront = function () {
            if (opened.length) {
                $scope.showLayer(opened[opened.length - 1]);
            }
        };

        function releaseLayers() {
            opened.forEach(layer => {
                manager.unregister(layer.id);
                layer.zIndex = 0;
            });
            opened.length = 0;
        }

        $scope.clearAll = function () {
            releaseLayers();
            updateStats();
        };
        $scope.refreshStats = updateStats;
        $scope.$on('$destroy', releaseLayers);
        $scope.$watchCollection(() => manager.getActiveInstances(), updateStats);
        updateStats();
    }]);
