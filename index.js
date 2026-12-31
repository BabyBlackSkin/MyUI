const app = angular.module('mobApp', ['ngRoute', 'ngAnimate', 'ngMessages'])
// .value('$routerRootComponent', 'mobApp')
app.config(['$logProvider', '$routeProvider', function ($logProvider, $routeProvider) {
    // $logProvider.debugEnabled(true)

    $routeProvider
        .when('/home', {
            templateUrl: 'home',
            controller: 'IndexCtrl'
        })
        .when('/button', {
            templateUrl: './controller/button/button.html',
            controller: 'ButtonCtrl'
        })
        .when('/inputNumber', {
            templateUrl: './controller/input-number/inputNumber.html',
            controller: 'InputNumberCtrl'
        })
        .when('/input', {
            templateUrl: './controller/input/input.html',
            controller: 'InputCtrl'
        })
        .when('/inputTag', {
            templateUrl: './controller/input-tag/input-tag.html',
            controller: 'InputTagCtrl'
        })
        .when('/radio', {
            templateUrl: './controller/radio/radio.html',
            controller: 'RadioCtrl'
        })
        .when('/checkBox', {
            templateUrl: './controller/checkbox/checkbox.html',
            controller: 'CheckBoxCtrl'
        })
        .when('/popper', {
            templateUrl: './controller/popper/popper.html',
            controller: 'PopperCtrl',
            controllerAs: 'home',
        })

        .when('/select', {
            templateUrl: './controller/select/select.html',
            controller: 'SelectCtrl',
            controllerAs: 'select',
        })

        .when('/treeSelect', {
            templateUrl: './controller/tree-select/index.html',
            controller: 'TreeSelectCtrl',
            controllerAs: 'treeSelect',
        })
        .when('/switch', {
            templateUrl: './controller/switch/switch.html',
            controller: 'SwitchCtrl',
            controllerAs: 'switch',
        })
        .when('/timepicker', {
            templateUrl: './controller/datetime-picker/timepicker.html',
            controller: 'TimepickerCtrl',
            controllerAs: 'timepicker',
        })
        .when('/timePicker', {
            templateUrl: './controller/time-picker/time-picker.html',
            controller: 'TimePickerCtrl',
            controllerAs: 'ctrl',
        })
        .when('/timeSpinner', {
            templateUrl: './controller/time-spinner/index.html',
            controller: 'TimeSpinnerCtrl',
            controllerAs: 'ctrl',
        })
        .when('/dateTimePicker', {
            templateUrl: './controller/date-time-picker/date-time-picker.html',
            controller: 'DateTimePickerCtrl',
            controllerAs: 'ctrl',
        })

        .when('/form', {
            templateUrl: './controller/form/form.html',
            controller: 'FormCtrl',
            controllerAs: 'form',
        })
        .when('/experimental', {
            templateUrl: './controller/experimental/index.html',
            controller: 'Experimental',
            controllerAs: 'experimental',
        })
        .when('/tree', {
            templateUrl: './controller/tree/index.html',
            controller: 'Tree',
            controllerAs: 'tree',
        })
        .when('/icon', {
            templateUrl: './controller/icon/index.html',
            controller: 'Icon',
            controllerAs: 'icon',
        })
        .when('/blog', {
            templateUrl: './controller/blog/index.html',
            controller: 'BlogCtrl',
            controllerAs: 'BlogCtrl',
        })
        .when('/datePickerPane', {
            templateUrl: './controller/date-picker-pane/index.html',
            controller: 'DatePickerPaneCtrl',
            controllerAs: 'ctrl',
        })
        .when('/datePicker', {
            templateUrl: './controller/date-picker/date-picker.html',
            controller: 'DatePicker',
            controllerAs: 'ctrl',
        })
        .when('/table', {
            templateUrl: './controller/table/index.html',
            controller: 'TableCtrl'
        })
        .when('/transfer', {
            templateUrl: './controller/transfer/index.html',
            controller: 'TransferCtrl'
        })
        .when('/pagination', {
            templateUrl: './controller/pagination/index.html',
            controller: 'Pagination'
        })
        .when('/collapse', {
            templateUrl: './controller/collapse/index.html',
            controller: 'Collapse'
        })
        .when('/empty', {
            templateUrl: './controller/empty/index.html',
            controller: 'Empty'
        })
        .when('/drawer', {
            templateUrl: './controller/drawer/index.html',
            controller: 'DrawerCtrl'
        })
        .when('/dialog', {
            templateUrl: './controller/dialog/index.html',
            controller: 'DialogCtrl'
        })
        .when('/segmented', {
            templateUrl: './controller/segmented/index.html',
            controller: 'SegmentedCtrl'
        })
        .when('/skeleton', {
            templateUrl: './controller/skeleton/index.html',
            controller: 'SkeletonCtrl'
        })
        .when('/tag', {
            templateUrl: './controller/tag/index.html',
            controller: 'TagCtrl'
        })
        .when('/z-index-demo', {
            templateUrl: './controller/z-index-demo/index.html',
            controller: 'ZIndexDemoCtrl'
        })
        .when('/message-box', {
            templateUrl: './controller/message-box/index.html',
            controller: 'MessageBoxCtrl'
        })
        .when('/message', {
            templateUrl: './controller/message/index.html',
            controller: 'MessageCtrl'
        })
        .when('/notification', {
            templateUrl: './controller/notification/index.html',
            controller: 'NotificationCtrl'
        })
        .when('/descriptions', {
            templateUrl: './controller/descriptions/index.html',
            controller: 'Descriptions'
        })
        .when('/progress', {
            templateUrl: './controller/progress/index.html',
            controller: 'ProgressCtrl'
        })
        .otherwise({redirectTo: '/home'})
}]);
// 首页、搜索和文档导航共用一份组件目录。
app.controller('DocsCtrl', function ($scope, $location, $document, $window) {
    const docs = this;
    docs.groups = [
        { title: '基础组件', items: [
            ['button', 'Button', '按钮'], ['icon', 'Icon', '图标'], ['popper', 'Popper', '容器']
        ]},
        { title: '表单组件', items: [
            ['input', 'Input', '输入框'], ['inputTag', 'InputTag', '标签输入框'],
            ['inputNumber', 'InputNumber', '数字输入框'], ['radio', 'Radio', '单选框'],
            ['checkBox', 'Checkbox', '多选框'], ['select', 'Select', '选择器'],
            ['treeSelect', 'TreeSelect', '树形选择器'], ['switch', 'Switch', '开关'],
            ['form', 'Form', '表单', '开发中'], ['transfer', 'Transfer', '穿梭框']
        ]},
        { title: '日期与时间', items: [
            ['datePickerPane', 'DatePickerPane', '日期面板'],
            ['datePicker', 'DatePicker', '日期选择器'], ['timeSpinner', 'TimeSpinner', '时间面板'],
            ['timePicker', 'TimePicker', '时间选择器'], ['dateTimePicker', 'DateTimePicker', '日期时间选择器']
        ]},
        { title: '数据展示', items: [
            ['table', 'Table', '表格'], ['tree', 'Tree', '树形控件'], ['pagination', 'Pagination', '分页'],
            ['collapse', 'Collapse', '折叠面板'], ['empty', 'Empty', '空状态'],
            ['progress', 'Progress', '进度条'], ['segmented', 'Segmented', '分段控制器'],
            ['skeleton', 'Skeleton', '骨架屏'], ['tag', 'Tag', '标签'], ['descriptions', 'Descriptions', '描述列表']
        ]},
        { title: '反馈组件', items: [
            ['drawer', 'Drawer', '抽屉'], ['dialog', 'Dialog', '对话框'], ['message-box', 'MessageBox', '消息弹出层'],
            ['message', 'Message', '消息提示'], ['notification', 'Notification', '通知'],
            ['z-index-demo', 'Z-Index', '层级管理器', '实验性']
        ]}
    ];
    const components = [];
    docs.groups.forEach(group => {
        group.items = group.items.map(([id, name, label, status]) => {
            const item = {id, name, label, status, path: '/' + id, category: group.title};
            components.push(item);
            return item;
        });
    });
    docs.featured = ['button', 'input', 'switch', 'datePicker', 'table', 'select', 'progress', 'dialog']
        .map(id => components.find(item => item.id === id));
    docs.search = function () {
        const query = docs.query.toLowerCase().replace(/\s/g, '');
        docs.matches = components.filter(item => (item.name + item.label).toLowerCase().includes(query));
    };
    docs.close = function () {
        docs.query = '';
        docs.menuOpen = false;
    };
    docs.go = function (item) {
        if (item) {
            $location.path(item.path);
            docs.close();
        }
    };
    function shortcuts(event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            $document[0].getElementById('docs-search').focus();
        }
        if (event.key === 'Escape') {
            $scope.$evalAsync(docs.close);
        }
    }
    $document.on('keydown', shortcuts);
    $scope.$on('$destroy', () => $document.off('keydown', shortcuts));
    $scope.$on('$routeChangeSuccess', function () {
        docs.close();
        docs.path = $location.path();
        docs.current = components.find(item => item.path === docs.path);
        docs.isDoc = !!docs.current || docs.path === '/timepicker';
        $document[0].title = 'MyUI · ' + (docs.current ? docs.current.name + ' ' + docs.current.label : 'AngularJS 组件库');
        $window.scrollTo(0, 0);
    });
});
