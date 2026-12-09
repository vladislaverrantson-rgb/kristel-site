import os
import requests
from aiogram import Bot, Dispatcher, F, types
from aiogram.types import Message, ReplyKeyboardMarkup, KeyboardButton, InlineKeyboardMarkup, InlineKeyboardButton, ReplyKeyboardRemove
from aiogram.fsm.state import StatesGroup, State
from aiogram.fsm.context import FSMContext
from aiogram.filters import CommandStart, Command
import asyncio

BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN")
SITE_URL = os.environ.get("SITE_URL", "https://kristel-textile.ru")
BOT_SECRET = os.environ.get("BOT_SECRET", "kristel-bot-secret-2026")

if not BOT_TOKEN:
    raise RuntimeError("TELEGRAM_BOT_TOKEN не задан")

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()


class AddProduct(StatesGroup):
    waiting_for_photo = State()
    waiting_for_title = State()
    waiting_for_category = State()
    waiting_for_price = State()
    waiting_for_brand = State()


CATEGORIES = {
    "bedding": "Постельное бельё",
    "bath": "Полотенца и ванная",
    "table": "Скатерти для кухни",
    "living": "Плед и декор",
    "beach": "Купальники и туники",
    "gifts": "Подарки",
}

MAIN_MENU = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="➕ Добавить товар")],
        [KeyboardButton(text="✏️ Редактировать товар"), KeyboardButton(text="🗑️ Удалить товар")],
        [KeyboardButton(text="ℹ️ О боте")],
    ],
    resize_keyboard=True,
)

CATEGORY_KEYBOARD = InlineKeyboardMarkup(
    inline_keyboard=[
        [InlineKeyboardButton(text=name, callback_data=f"cat_{slug}")]
        for slug, name in CATEGORIES.items()
    ]
)


def remove_kb():
    return ReplyKeyboardRemove()


@dp.message(CommandStart())
async def cmd_start(message: Message):
    await message.answer(
        "Добро пожаловать в бот каталога Kristel!\n\n"
        "Используйте кнопки ниже для работы с товарами.",
        reply_markup=MAIN_MENU,
    )


@dp.message(F.text == "➕ Добавить товар")
async def btn_add(message: Message, state: FSMContext):
    await state.set_state(AddProduct.waiting_for_photo)
    await message.answer(
        "Отправьте фото товара (одно изображение).\n"
        "Чтобы отменить — нажмите /cancel.",
        reply_markup=remove_kb(),
    )


@dp.message(F.text == "✏️ Редактировать товар")
async def btn_edit(message: Message):
    await message.answer(
        "Редактирование пока в разработке.\n"
        "Пришлите ссылку на товар с сайта и напишите, что изменить (название/цена/статус), "
        "и я передам это администратору.",
        reply_markup=MAIN_MENU,
    )


@dp.message(F.text == "🗑️ Удалить товар")
async def btn_delete(message: Message):
    await message.answer(
        "Удаление пока в разработке.\n"
        "Пришлите ссылку на товар с сайта, который нужно убрать из каталога.",
        reply_markup=MAIN_MENU,
    )


@dp.message(F.text == "ℹ️ О боте")
async def btn_info(message: Message):
    await message.answer(
        "Бот каталога Kristel.\n\n"
        "Через кнопку «Добавить товар» можно быстро разместить новый товар в интернет-магазине:\n"
        "1. Пришлите фото\n"
        "2. Название\n"
        "3. Категорию\n"
        "4. Цену\n"
        "5. Бренд\n\n"
        "Товар появится на сайте kristel-textile.ru сразу после публикации.",
        reply_markup=MAIN_MENU,
    )


@dp.message(Command("add"))
async def cmd_add(message: Message, state: FSMContext):
    await state.set_state(AddProduct.waiting_for_photo)
    await message.answer(
        "Отправьте фото товара (одно изображение).\n"
        "Чтобы отменить — напишите /cancel.",
        reply_markup=remove_kb(),
    )


@dp.message(Command("cancel"))
async def cmd_cancel(message: Message, state: FSMContext):
    await state.clear()
    await message.answer("Отменено. Вернулись в главное меню.", reply_markup=MAIN_MENU)


@dp.message(AddProduct.waiting_for_photo, F.photo)
async def receive_photo(message: Message, state: FSMContext):
    photo = message.photo[-1]
    file_info = await bot.get_file(photo.file_id)
    file_bytes = await bot.download_file(file_info.file_path)

    await state.update_data(photo_bytes=file_bytes.read(), photo_name=photo.file_unique_id + ".jpg")
    await state.set_state(AddProduct.waiting_for_title)
    await message.answer("Отлично! Теперь введите название товара.")


@dp.message(AddProduct.waiting_for_photo)
async def wrong_photo(message: Message):
    await message.answer("Пожалуйста, отправьте именно фото товара.")


@dp.message(AddProduct.waiting_for_title, F.text)
async def receive_title(message: Message, state: FSMContext):
    await state.update_data(title=message.text)
    await state.set_state(AddProduct.waiting_for_category)
    await message.answer(
        "Выберите категорию товара:",
        reply_markup=CATEGORY_KEYBOARD,
    )


@dp.message(AddProduct.waiting_for_title)
async def wrong_title(message: Message):
    await message.answer("Пожалуйста, введите текстовое название товара.")


@dp.callback_query(F.data.startswith("cat_"))
async def receive_category(callback, state: FSMContext):
    slug = callback.data.replace("cat_", "")
    name = CATEGORIES.get(slug, slug)
    await state.update_data(category=slug)
    await state.set_state(AddProduct.waiting_for_price)
    await callback.message.edit_text(f"Категория выбрана: {name}")
    await callback.message.answer("Введите цену в рублях (или напишите «по запросу»):")
    await callback.answer()


@dp.message(AddProduct.waiting_for_category)
async def wrong_category(message: Message):
    await message.answer("Пожалуйста, выберите категорию из кнопок выше.")


@dp.message(AddProduct.waiting_for_price, F.text)
async def receive_price(message: Message, state: FSMContext):
    text = message.text.strip()
    price = None
    if text.lower() not in ("по запросу", "-", ""):
        try:
            price = float(text.replace(" ", "").replace(",", "."))
        except ValueError:
            await message.answer("Неверный формат цены. Введите число или «по запросу»:")
            return
    await state.update_data(price=price)
    await state.set_state(AddProduct.waiting_for_brand)
    await message.answer("Введите бренд (или «пропустить»):")


@dp.message(AddProduct.waiting_for_price)
async def wrong_price(message: Message):
    await message.answer("Пожалуйста, введите цену текстом.")


@dp.message(AddProduct.waiting_for_brand, F.text)
async def receive_brand(message: Message, state: FSMContext):
    text = message.text.strip()
    brand = None if text.lower() in ("пропустить", "-", "") else text
    await state.update_data(brand=brand)

    data = await state.get_data()
    await state.clear()

    try:
        files = {}
        if data.get("photo_bytes"):
            files["file"] = (data["photo_name"], data["photo_bytes"], "image/jpeg")

        data_to_send = {
            "title": data.get("title", "Товар"),
            "category": data.get("category", "gifts"),
            "price": str(data["price"]) if data.get("price") else "",
            "brand": data.get("brand") or "",
        }

        headers = {"x-bot-secret": BOT_SECRET}
        resp = requests.post(f"{SITE_URL}/api/products", data=data_to_send, files=files, headers=headers, timeout=60)

        if resp.status_code == 200:
            await message.answer("✅ Товар добавлен в каталог Kristel!", reply_markup=MAIN_MENU)
        else:
            await message.answer(f"❌ Ошибка при добавлении: {resp.text[:200]}", reply_markup=MAIN_MENU)
    except Exception as e:
        await message.answer(f"❌ Ошибка отправки на сайт: {str(e)[:200]}", reply_markup=MAIN_MENU)


@dp.message(AddProduct.waiting_for_brand)
async def wrong_brand(message: Message):
    await message.answer("Пожалуйста, введите бренд текстом.")


async def main():
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
