/* @odoo-module */

import { patch } from "@web/core/utils/patch";
import { NotificationItem } from "@mail/core/web/notification_item";

patch(NotificationItem.prototype, {
    setup() {
        super.setup();
    },

    async aFunction(ev) {
        this.props.onClick(ev?.target === this.markAsReadRef?.el);

        await new Promise((r) => setTimeout(r, 0));

        const expandBtn = document.querySelector("button.o-mail-ChatWindow-command");
        if (expandBtn && expandBtn.title === "Open Form View") {
            expandBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        }
    },
});
