// Copyright (c) 2025, kamel and contributors
// For license information, please see license.txt

frappe.ui.form.on("Test", {
	refresh(frm) {

        frm.add_custom_button("print users",()=>{
            window.open(`/printview?doctype=${frm.doc.doctype}&name=${frm.doc.name}&format=${'kamel'}&trigger_print=1&no_letterhead=0&_lang=ar`)
        })

	},
});
