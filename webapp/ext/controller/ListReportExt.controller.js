sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (MessageToast, Fragment, Filter, FilterOperator) {
    "use strict";

    let _oDialog;

    return {
        dropdown: function () {
            if (!_oDialog) {
                Fragment.load({
                    id: "DropdownFrag",   // <-- add a fixed Fragment ID
                    name: "nttdata.zspfli.ext.controller.fragments.DropdownDialog",
                    controller: this
                }).then(function (oDialog) {
                    _oDialog = oDialog;
                    let oModel = this.getOwnerComponent().getModel();
                    _oDialog.setModel(oModel);
                    _oDialog.open();
                }.bind(this));
            } else {
                _oDialog.open();
            }
        
        },
        
        onDialogOk: function () {
            let sCarrid = sap.ui.core.Fragment.byId("DropdownFrag", "idCarridSelect").getSelectedKey();
            let sConnid = sap.ui.core.Fragment.byId("DropdownFrag", "idConnidSelect").getSelectedKey();

            let oTable = this.extensionAPI.getTable();

            let aFilters = [];
            if (sCarrid) {
                aFilters.push(new Filter("Carrid", FilterOperator.EQ, sCarrid));
            }
            if (sConnid) {
                aFilters.push(new Filter("Connid", FilterOperator.EQ, sConnid));
            }

            let oBinding = oTable.getBinding("items");
            oBinding.filter(aFilters);

            _oDialog.close();
            MessageToast.show("Filtered Airline: " + sCarrid + " | Connection: " + sConnid);
        },

        onDialogCancel: function () {
            _oDialog.close();
        }
    };
});
