sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"yoga/ui/managepon/test/integration/pages/PurchaseOrderSetList",
	"yoga/ui/managepon/test/integration/pages/PurchaseOrderSetObjectPage",
	"yoga/ui/managepon/test/integration/pages/PurchaseItemsSetObjectPage"
], function (JourneyRunner, PurchaseOrderSetList, PurchaseOrderSetObjectPage, PurchaseItemsSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('yoga/ui/managepon') + '/test/flp.html#app-preview',
        pages: {
			onThePurchaseOrderSetList: PurchaseOrderSetList,
			onThePurchaseOrderSetObjectPage: PurchaseOrderSetObjectPage,
			onThePurchaseItemsSetObjectPage: PurchaseItemsSetObjectPage
        },
        async: true
    });

    return runner;
});

