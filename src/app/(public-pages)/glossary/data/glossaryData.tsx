export const glossaryTerms = [
    {
        term: '50% Rule',
        letter: '#',
        description:
           'A simple stock-planning guideline where keeping inventory around half of the expected demand can help reduce excess stock while maintaining availability.',
    },
    {
        term: '100% Stock Count',
        letter: '#',
        description:
            'A physical item owned or used by an organization that has ongoing value or purpose, such as equipment, tools, computers, or vehicles.',
    },
    {
        term: 'Asset',
        letter: 'A',
        description:
            'A physical item owned or used by an organization that has ongoing value or purpose, such as equipment, tools, computers, or vehicles.',
    },
    {
        term: 'Asset Tracking',
        letter: 'A',
        description:
            'The process of keeping records about physical assets, including their location, status, assigned user, and current condition.',
    },
    {
        term: 'Available Stock',
        letter: 'A',
        description:
            'The quantity of an inventory item that is currently available for use, assignment, or issue.',
    },
    {
        term: 'Barcode',
        letter: 'B',
        description:
            'A machine-readable code used to identify an inventory item and quickly access its information.',
    },
    {
        term: 'Cycle Count',
        letter: 'C',
        description:
            'A method of checking inventory by regularly counting selected items instead of performing a complete stock count at once.',
    },
    {
        term: 'Consumable',
        letter: 'C',
        description:
            'An item that is normally used up during everyday operations and needs to be replaced, such as batteries, packaging, or cleaning supplies.',
    },
    {
        term: 'Inventory',
        letter: 'I',
        description:
            'The collection of physical items, supplies, parts, equipment, or products that an organization keeps for use, sale, or operations.',
    },
    {
        term: 'Inventory Adjustment',
        letter: 'I',
        description:
            'A change made to a recorded inventory quantity when the physical quantity differs from what is currently recorded.',
    },
    {
        term: 'Inventory Location',
        letter: 'I',
        description:
            'The physical place where an inventory item is stored or assigned, such as a warehouse, room, shelf, vehicle, or office.',
    },
    {
        term: 'Low Stock',
        letter: 'L',
        description:
            'A situation where the quantity of an inventory item has fallen below a defined level and may need replenishment.',
    },
    {
        term: 'On-Hand Quantity',
        letter: 'O',
        description:
            'The number of units currently recorded as physically available in inventory.',
    },
    {
        term: 'Overstock',
        letter: 'O',
        description:
            'A situation where an organization has significantly more of an item than it currently needs.',
    },
    {
        term: 'QR Code',
        letter: 'Q',
        description:
            'A two-dimensional code that can be scanned to quickly access information associated with an inventory item.',
    },
    {
        term: 'Reorder Point',
        letter: 'R',
        description:
            'The inventory level at which replenishment should be considered to help prevent an item from running out.',
    },
    {
        term: 'SKU',
        letter: 'S',
        description:
            'Short for Stock Keeping Unit, a unique identifier used to distinguish and organize inventory items or product variations.',
    },
    {
        term: 'Serial Number',
        letter: 'S',
        description:
            'A unique identifier assigned to an individual physical item, allowing that specific unit to be distinguished from others.',
    },
    {
        term: 'Stock Count',
        letter: 'S',
        description:
            'The process of physically counting inventory and comparing the result with the quantity recorded in the inventory system.',
    },
    {
        term: 'Stockout',
        letter: 'S',
        description:
            'A situation where no usable quantity of an inventory item remains when that item is needed.',
    },
    {
        term: 'Stock Transfer',
        letter: 'S',
        description:
            'The process of moving inventory from one location, department, vehicle, or storage area to another.',
    },
    {
        term: 'Tool Tracking',
        letter: 'T',
        description:
            'The practice of recording which tools an organization owns, where they are located, and who currently has them.',
    },
    {
        term: 'Unit of Measure',
        letter: 'U',
        description:
            'The standard used to describe how an inventory item is counted, such as pieces, boxes, kilograms, liters, or packs.',
    },
    {
        term: 'Warehouse',
        letter: 'W',
        description:
            'A designated facility or storage area used to organize and store inventory, equipment, materials, or products.',
    },
]

export const glossaryLetters = [
    ...new Set(glossaryTerms.map((item) => item.letter)),
]

export const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')