import { defineArrayMember, defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Товар",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Название",
      description: "Например: Комплект постельного белья из сатина",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Адрес карточки",
      description: "Заполняется автоматически по названию латинскими буквами",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Категория",
      type: "string",
      options: {
        list: [
          { title: "Постельное бельё", value: "bedding" },
          { title: "Полотенца и ванная", value: "bath" },
          { title: "Скатерти и стол", value: "table" },
          { title: "Пледы и подушки", value: "living" },
          { title: "Купальники и туники", value: "beach" },
          { title: "Подарки", value: "gifts" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "images",
      title: "Фотографии",
      description: "До трёх фото: общий вид, фактура и этикетка. Первое станет обложкой",
      type: "array",
      of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: "price",
      title: "Цена в рублях",
      description: "Только число. Если оставить пустым, на сайте будет «Цена по запросу»",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({ name: "brand", title: "Бренд", type: "string" }),
    defineField({ name: "country", title: "Страна", type: "string" }),
    defineField({ name: "composition", title: "Состав и ткань", type: "string" }),
    defineField({ name: "size", title: "Размер или комплектация", type: "text", rows: 2 }),
    defineField({ name: "description", title: "Короткое описание", type: "text", rows: 4 }),
    defineField({
      name: "featured",
      title: "Показывать на главной",
      description: "На главной появятся первые четыре отмеченных товара",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "images.0" },
  },
});
