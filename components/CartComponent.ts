    import { $ } from '@wdio/globals';

class CartComponent {

    private get cartIcon() {
        return $('.shopping_cart_link');
    }

    private get cartBadge() {
        return $('.shopping_cart_badge');
    }

    async openCart(): Promise<void> {
        await this.cartIcon.click();
    }

    async getCartCount(): Promise<string> {
        return await this.cartBadge.getText();
    }
}

export default new CartComponent();