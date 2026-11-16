app
.controller('InputCtrl', ['$scope', function IndexCtrl($scope) {
    this.domain = 'example';
    this.keyword = '';
    this.searchResult = '';
    this.showAppend = true;
    this.search = function () {
        this.searchResult = this.keyword ? '搜索内容：' + this.keyword : '请先输入搜索内容';
    };
}])
