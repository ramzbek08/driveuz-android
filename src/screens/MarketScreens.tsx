import { dishes, grocery, household, pharmacy, recentSearches, restaurants } from '../data/seed'
import { money } from '../format'
import { useStore } from '../store/AppStore'
import type { Product } from '../domain/types'
import { AppBar, Card, Chip, EmptyState, PrimaryButton, Qty, Row, Screen } from '../ui/kit'
import { IconBag, IconFood, IconSearch, IconStore } from '../ui/icons'

function CartButton() {
  const store = useStore()
  return (
    <button className="icon-btn cart-btn" onClick={() => store.open('cart')} type="button" aria-label="Savat">
      <IconBag />
      {store.cartCount > 0 ? <span className="cart-count">{store.cartCount}</span> : null}
    </button>
  )
}

export function SearchScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Qidiruv" />
      <input className="search" defaultValue="plov" />
      <div className="chips overlay-chips">
        {['Hammasi', 'Taom', 'Restoran', 'Market'].map((item, index) => (
          <Chip key={item} label={item} selected={index === 0} />
        ))}
      </div>
      <div className="menu-card">
        <Row title="Plov · choyxona usulida" subtitle="Rayhon · 38 000 soʻm" icon={<IconFood size={18} />} onClick={() => store.open('itemCustomize')} />
        <Row title="Plov Markazi" subtitle="Restoran · 4.8" icon={<IconFood size={18} />} onClick={() => store.open('restaurant')} />
        <Row title="Guruch Devzira, 1 kg" subtitle="Market · 32 000 soʻm" icon={<IconStore size={18} />} onClick={() => { store.setSelectedProduct(grocery[0]); store.open('productDetail') }} />
      </div>
      <p className="group">OXIRGI QIDIRUVLAR</p>
      <div className="menu-card">
        {recentSearches.map((item) => (
          <Row key={item} title={item} icon={<IconSearch size={18} />} />
        ))}
      </div>
    </Screen>
  )
}

export function Restaurants({ national = false }: { national?: boolean }) {
  const store = useStore()
  return (
    <Screen>
      <AppBar title={national ? 'Milliy taomlar' : 'Restoranlar'} />
      {restaurants.map((restaurant) => (
        <Card key={restaurant.id} onClick={() => store.open('restaurant')}>
          <strong>{restaurant.name}</strong>
          <small>{restaurant.meta} · {restaurant.eta} · {restaurant.fee}</small>
        </Card>
      ))}
    </Screen>
  )
}

export function RestaurantDetail() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Rayhon milliy taomlari" right={<CartButton />} />
      {dishes.map((dish) => (
        <Card
          key={dish.id}
          onClick={() => {
            store.setSelectedDish(dish)
            store.open('itemCustomize')
          }}
        >
          <strong>{dish.name}</strong>
          <small>{dish.subtitle} · {money(dish.price)}</small>
        </Card>
      ))}
    </Screen>
  )
}

export function ItemCustomize() {
  const store = useStore()
  const dish = store.selectedDish
  return (
    <Screen>
      <AppBar title={dish.name} />
      <p className="muted">{dish.subtitle}</p>
      <Chip label="Toʻliq (450 g)" selected />
      <Chip label="Yarim" />
      <Chip label="Qoʻshimcha goʻsht · +8 000" />
      <PrimaryButton
        onClick={() => {
          store.addToCart({ id: dish.id, name: dish.name, subtitle: dish.subtitle, price: dish.price, store: 'Rayhon', category: 'restaurant' })
          store.open('cart')
        }}
      >
        Savatga · {money(dish.price)}
      </PrimaryButton>
    </Screen>
  )
}

function ProductList({ title, subtitle, products }: { title: string; subtitle: string; products: Product[] }) {
  const store = useStore()
  return (
    <Screen>
      <AppBar title={title} subtitle={subtitle} right={<CartButton />} />
      {title === 'Dorixona' ? <button className="text-btn" onClick={() => store.open('pharmacyFilter')} type="button">Filtr</button> : null}
      {products.map((product) => {
        const qty = store.qty(product.id)
        return (
          <div className="product" key={product.id}>
            <button className="product-copy" onClick={() => { store.setSelectedProduct(product); store.open(product.category === 'pharmacy' ? 'medicineDetail' : 'productDetail') }} type="button">
              <strong>{product.name}</strong>
              <small>{product.subtitle}</small>
              <p>
                {money(product.price)}
                {product.oldPrice ? <s>{money(product.oldPrice)}</s> : null}
              </p>
            </button>
            {qty === 0 ? (
              <button className="plus" onClick={() => store.addToCart(product)} type="button">+</button>
            ) : (
              <Qty value={qty} onMinus={() => store.changeQty(product.id, -1)} onPlus={() => store.changeQty(product.id, 1)} />
            )}
          </div>
        )
      })}
      {store.cartCount > 0 ? <PrimaryButton onClick={() => store.open('cart')}>Savat · {money(store.cartTotal)}</PrimaryButton> : null}
    </Screen>
  )
}

export function PharmacyScreen() {
  return <ProductList title="Dorixona" subtitle="Oxy Pharm · 25–35 daqiqa" products={pharmacy} />
}
export function GroceryScreen() {
  return <ProductList title="Korzinka · Market" subtitle="15–25 daq" products={grocery} />
}
export function HouseholdScreen() {
  return <ProductList title="Uy-roʻzgʻor" subtitle="Tozalik va sovgʻalar" products={household} />
}

export function ProductDetail({ medicine = false }: { medicine?: boolean }) {
  const store = useStore()
  const product = store.selectedProduct
  return (
    <Screen>
      <AppBar title={product.name} subtitle={product.store} />
      <p>{product.subtitle}</p>
      {medicine && product.prescription ? <p className="banner warn">Retsept kerak. Kuryer tekshiradi.</p> : null}
      <h2>{money(product.price)}</h2>
      <PrimaryButton onClick={() => store.addToCart(product)}>Savatga qoʻshish</PrimaryButton>
    </Screen>
  )
}

export function PharmacyFilter() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Filtr" />
      <Chip label="Arzonidan" selected />
      <Chip label="Retseptsiz" />
      <PrimaryButton onClick={store.back}>Qoʻllash</PrimaryButton>
    </Screen>
  )
}

export function CartScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Savat" />
      {store.cart.length === 0 ? <EmptyState title="Savat boʻsh" text="Market yoki restorandan mahsulot qoʻshing." /> : null}
      {store.cart.map((line) => (
        <div className="product" key={line.id}>
          <div>
            <strong>{line.product.name}</strong>
            <small>{money(line.product.price * line.qty)}</small>
          </div>
          <Qty value={line.qty} onMinus={() => store.changeQty(line.id, -1)} onPlus={() => store.changeQty(line.id, 1)} />
        </div>
      ))}
      {store.cart.length > 0 ? (
        <PrimaryButton onClick={() => store.open('checkout')}>Buyurtma berish · {money(store.cartTotal + 3000)}</PrimaryButton>
      ) : null}
    </Screen>
  )
}

export function CheckoutScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Buyurtma" />
      <Card>
        <p>Mahsulotlar · {money(store.cartTotal)}</p>
        <p>Yetkazish · Bepul</p>
        <p>Xizmat toʻlovi · {money(3000)}</p>
        <strong>Jami · {money(store.cartTotal + 3000)}</strong>
      </Card>
      {store.error ? <p className="error">{store.error}</p> : null}
      <PrimaryButton disabled={store.cart.length === 0 || store.busy} onClick={() => void store.placeOrder()}>
        Tasdiqlash
      </PrimaryButton>
    </Screen>
  )
}

export function ConfirmedScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Buyurtma qabul qilindi" />
      <p className="muted">Kuryer tez orada doʻkonga yoʻl oladi.</p>
      <PrimaryButton onClick={() => store.open('tracking')}>Kuzatish</PrimaryButton>
    </Screen>
  )
}

export function TrackingScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Yetkazish" />
      <p>✓ Buyurtma tasdiqlandi</p>
      <p>✓ Kuryer doʻkonda</p>
      <p>➜ Yoʻlda</p>
      <PrimaryButton onClick={() => store.open('rate')}>Yetkazildi</PrimaryButton>
    </Screen>
  )
}

export function RateScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Buyurtma yetkazildi" />
      <p>Kuryerni baholang</p>
      <div className="chips">
        {[1, 2, 3, 4, 5].map((star) => (
          <Chip key={star} label={`${star} ★`} selected={store.rating === star} onClick={() => store.setRating(star)} />
        ))}
      </div>
      <PrimaryButton onClick={store.home}>Yuborish</PrimaryButton>
    </Screen>
  )
}
