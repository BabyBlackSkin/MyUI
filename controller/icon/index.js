app.controller('Icon', function ($scope, $window, $timeout) {
    const vm = this;
    // 名称与组件注册名一致，保留已有的 filed 拼写。
    const groups = {
        '常用操作': [
            ['search', '搜索'], ['edit', '编辑'], ['delete', '删除'], ['setting', '设置'],
            ['calendar', '日历 日期'], ['clock', '时钟 时间'], ['visible', '显示 可见'],
            ['invisible', '隐藏 不可见'], ['increase', '增加 加号'], ['decrease', '减少 减号'],
            ['more-filled', '更多']
        ],
        '方向导航': [
            ['arrow-left', '向左'], ['arrow-right', '向右'], ['arrow-up', '向上'], ['arrow-down', '向下'],
            ['double-arrow-left', '双箭头向左'], ['double-arrow-right', '双箭头向右'],
            ['caret-left', '三角向左'], ['caret-right', '三角向右'], ['caret-top', '三角向上'], ['caret-bottom', '三角向下']
        ],
        '状态反馈': [
            ['check', '勾选 确认'], ['close', '关闭 取消'], ['circle-close', '圆形关闭'],
            ['warning', '警告'], ['loading', '加载'], ['circular', '环形加载'],
            ['info-filled', '信息 提示'], ['question-filed', '帮助 问号'],
            ['circle-check-filled', '成功 确认'], ['success-filed', '成功'],
            ['warning-filled', '警告'], ['circle-close-filled', '错误 关闭']
        ],
        '文件管理': [
            ['folder', '文件夹'], ['document', '文档 文件'], ['document-add', '新增文档'],
            ['upload', '上传'], ['download', '下载']
        ]
    };
    const icons = [];
    Object.keys(groups).forEach(group => {
        groups[group].forEach(([name, keywords]) => {
            const tag = 'mob-icon-' + name;
            icons.push({group, name, keywords, markup: '<' + tag + '></' + tag + '>'});
        });
    });
    vm.tabs = ['全部', ...Object.keys(groups)];
    vm.active = vm.tabs[0];
    vm.query = '';
    vm.selected = icons[0];
    vm.results = icons;
    vm.filter = function (tab) {
        vm.active = tab;
        const key = vm.query.trim().toLowerCase().replace(/^mob-icon-/, '');
        vm.results = icons.filter(item =>
            (tab === vm.tabs[0] || item.group === tab) &&
            (item.name + item.keywords + item.group).includes(key));
        if (vm.results.length && !vm.results.includes(vm.selected)) {
            vm.selected = vm.results[0];
            vm.feedback = '';
        }
    };

    let timer;
    function feedback(item, text) {
        if (vm.selected !== item) return;
        $timeout.cancel(timer);
        vm.feedback = text;
        timer = $timeout(() => { vm.feedback = ''; }, 1800);
    }
    vm.copy = async function (item) {
        vm.selected = item;
        vm.feedback = '';
        try {
            await $window.navigator.clipboard.writeText(item.markup);
            $scope.$evalAsync(() => feedback(item, '已复制'));
        } catch (error) {
            // 内网 HTTP 环境可能不支持 Clipboard API，保留手动复制入口。
            const input = $window.document.getElementById('icon-markup');
            if (!input) return;
            input.value = item.markup;
            input.select();
            feedback(item, '请手动复制');
        }
    };
    $scope.$on('$destroy', () => $timeout.cancel(timer));
});

// 只编译目录中固定的组件标签，不拼接用户输入。
app.directive('docsGlyph', function ($compile) {
    return {
        restrict: 'A',
        link: function (scope, element) {
            element.append($compile(scope.item.markup)(scope));
        }
    };
});
