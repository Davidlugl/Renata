// Número de WhatsApp que se ofrece si el correo del formulario falla.
// Formato internacional, solo dígitos. Ejemplo: '573001234567'
const WHATSAPP_NUMBER = '573123101496';

// Traducciones al inglés. La clave es el texto exacto que aparece en index.html.
const EN = {
    // Navegación y portada
    'Inicio': 'Home',
    'Menú': 'Menu',
    'Ubicaciones': 'Locations',
    'Contacto': 'Contact',
    'Pedir Ahora': 'Order Now',
    'El auténtico sabor de México en Bogotá. ¡Disfruta de nuestros tacos, burritos y más!': 'The authentic flavor of Mexico in Bogotá. Enjoy our tacos, burritos and more!',
    'Pedir Ahora por Rappi': 'Order Now on Rappi',
    'Ver Nuestro Menú': 'See Our Menu',
    'Nuestro Menú': 'Our Menu',

    // Categorías y notas
    'Tortas': 'Sandwiches',
    'Sopas': 'Soups',
    'Plato especial': 'Special dish',
    'Adiciones': 'Add-ons',
    'Cerveza': 'Beer',
    'Bebidas': 'Drinks',
    'Aguas Frescas': 'Fresh Waters',
    'Destilados y mezclas': 'Spirits and Cocktails',
    'Con costra +$1.700': 'With cheese crust +$1.700',
    'Con totopos y limonada $26.500': 'With tortilla chips and lemonade $26.500',
    'Con totopos y limonada $33.600': 'With tortilla chips and lemonade $33.600',
    'Disponible de lunes a viernes hasta las 4:00 PM': 'Available Monday to Friday until 4:00 PM',
    'Combo burritos x2': 'Two-burrito combo',
    'Con totopos y gaseosa o agua': 'With tortilla chips and soda or water',
    'Con agua o gaseosa $28.400': 'With water or soda $28.400',
    'Con agua o gaseosa $32.400': 'With water or soda $32.400',
    'Con agua o gaseosa $38.400': 'With water or soda $38.400',
    'Con agua o gaseosa $42.400': 'With water or soda $42.400',
    'Solo viernes': 'Fridays only',
    'Solo martes': 'Tuesdays only',

    // Tacos
    'Bistec de res': 'Beef steak',
    'Tierno bistec de res sazonado a la perfección, servido en tortilla de maíz.': 'Tender beef steak seasoned to perfection, served on a corn tortilla.',
    'Pollo': 'Chicken',
    'Delicioso pollo desmechado con el toque especial de Renata Tacos.': 'Delicious shredded chicken with the special Renata Tacos touch.',
    'Suave y jugosa carne de cerdo confitada al estilo tradicional mexicano.': 'Tender and juicy pork confit in traditional Mexican style.',
    'Tortilla de maíz rellena de queso fundido, un clásico irresistible.': 'Corn tortilla filled with melted cheese, an irresistible classic.',
    'Cerdo marinado en achiote y cocinado lentamente, ¡sabor yucateco auténtico!': 'Pork marinated in annatto and slowly cooked, authentic Yucatecan flavor!',
    'Chicharrón': 'Pork crackling',
    'Crujiente chicharrón con un toque de limón y cilantro, ideal para los amantes del sabor.': 'Crispy pork crackling with a touch of lime and cilantro, perfect for flavor lovers.',
    'Cerdo al pastor': 'Pork al pastor',
    'Carne de cerdo adobada y cocinada al pastor, con piña y especias.': 'Adobo-marinated pork cooked al pastor style with pineapple and spices.',
    'Chorizo mexicano': 'Mexican chorizo',
    'Auténtico chorizo mexicano con ese toque picante y sabroso.': 'Authentic Mexican chorizo with a spicy and savory touch.',
    'Berenjena y champiñones': 'Eggplant and mushrooms',
    'Una opción vegetariana deliciosa con vegetales frescos y queso.': 'A delicious vegetarian option with fresh vegetables and cheese.',
    'Arequipe y queso': 'Dulce de leche and cheese',
    'Una dulce combinación de arequipe y queso, perfecta para un postre diferente.': 'A sweet mix of dulce de leche and cheese, perfect as a different dessert.',

    // Tortas
    'Sándwich mexicano con tierno bistec de res, frijoles, aguacate y aderezos.': 'Mexican sandwich with tender beef steak, beans, avocado and sauces.',
    'Deliciosa torta rellena de jugoso pollo, lechuga, tomate y mayonesa.': 'Delicious sandwich filled with juicy chicken, lettuce, tomato and mayo.',
    'Sándwich con carnitas tradicionales, aguacate, cebolla y cilantro.': 'Traditional carnitas sandwich with avocado, onion and cilantro.',
    'Torta con cerdo al pastor, piña, cebolla y cilantro, una explosión de sabor.': 'Al pastor pork sandwich with pineapple, onion and cilantro, a burst of flavor.',
    'Sándwich con chorizo mexicano, papas, crema y aguacate.': 'Mexican chorizo sandwich with potatoes, cream and avocado.',
    'Opción vegetariana con berenjena, champiñones, queso y aguacate.': 'Vegetarian option with eggplant, mushrooms, cheese and avocado.',

    'Torta de flautas': 'Flautas sandwich',
    'Nuestras flautas servidas en torta.': 'Our flautas served in a sandwich.',
    'Tortas en costra': 'Cheese-crusted sandwiches',
    'Cochinita': 'Cochinita',
    'Torta de bistec de res en costra.': 'Cheese-crusted beef steak sandwich.',
    'Torta de pollo en costra.': 'Cheese-crusted chicken sandwich.',
    'Torta de carnitas en costra.': 'Cheese-crusted carnitas sandwich.',
    'Torta de cochinita en costra.': 'Cheese-crusted cochinita sandwich.',
    'Torta de chicharrón en costra.': 'Cheese-crusted pork crackling sandwich.',
    'Torta de berenjena y champiñones en costra.': 'Cheese-crusted eggplant and mushroom sandwich.',
    'Torta de cerdo al pastor en costra.': 'Cheese-crusted pork al pastor sandwich.',
    'Torta de chorizo mexicano en costra.': 'Cheese-crusted Mexican chorizo sandwich.',

    // Flautas, sopas y plato especial
    'Flautas de Pollo': 'Chicken flautas',
    'Tortillas de maíz crujientes rellenas de pollo, servidas con crema y lechuga.': 'Crispy corn tortillas filled with chicken, served with cream and lettuce.',
    'Flautas de res': 'Beef flautas',
    'Tortillas crujientes rellenas de sabrosa carne de res, con guarniciones frescas.': 'Crispy tortillas filled with tasty beef, with fresh sides.',
    'Flautas mixtas': 'Mixed flautas',
    'Una combinación de flautas de pollo y res para que pruebes lo mejor de ambos.': 'A mix of chicken and beef flautas so you can taste the best of both.',
    'Sopa de pollo y limón': 'Chicken and lime soup',
    'Caldo reconfortante de pollo con un toque cítrico de limón y hierbas.': 'Comforting chicken broth with a citrus touch of lime and herbs.',
    '2 tacos, arroz rojo, frijol negro, limonada y ensalada.': '2 tacos, red rice, black beans, lemonade and salad.',

    // Burritos
    'Burrito sencillo tinga de pollo': 'Single chicken tinga burrito',
    'Burrito clásico con pollo desmechado en salsa tinga, arroz y frijoles.': 'Classic burrito with shredded chicken in tinga sauce, rice and beans.',
    'Burrito sencillo berenjena y champiñones': 'Single eggplant and mushroom burrito',
    'Burrito vegetariano con berenjena, champiñones, arroz y frijoles.': 'Vegetarian burrito with eggplant, mushrooms, rice and beans.',
    'Burrito sencillo carnitas': 'Single carnitas burrito',
    'Burrito con tiernas carnitas, arroz, frijoles y salsa.': 'Burrito with tender carnitas, rice, beans and sauce.',
    'Dos burritos de tinga de pollo acompañados de totopos y tu bebida favorita.': 'Two chicken tinga burritos with tortilla chips and your favorite drink.',
    'Dos burritos vegetarianos con berenjena y champiñones, totopos y bebida.': 'Two vegetarian eggplant and mushroom burritos, tortilla chips and a drink.',
    'Dos burritos de carnitas con totopos crujientes y una refrescante bebida.': 'Two carnitas burritos with crunchy tortilla chips and a refreshing drink.',

    // Gringas
    'Gringa con jugoso bistec de res y queso fundido en tortilla de harina.': 'Gringa with juicy beef steak and melted cheese in a flour tortilla.',
    'Gringa rellena de pollo desmechado y una generosa capa de queso derretido.': 'Gringa filled with shredded chicken and a generous layer of melted cheese.',
    'Gringa con nuestras deliciosas carnitas y queso, una combinación perfecta.': 'Gringa with our delicious carnitas and cheese, a perfect combo.',
    'Gringa con cerdo al pastor, piña y queso, un toque tropical y sabroso.': 'Gringa with pork al pastor, pineapple and cheese, a tasty tropical touch.',
    'Gringa con auténtico chorizo mexicano y queso fundido.': 'Gringa with authentic Mexican chorizo and melted cheese.',
    'Gringa vegetariana con berenjena, champiñones y queso derretido.': 'Vegetarian gringa with eggplant, mushrooms and melted cheese.',

    'Gringa de cochinita con queso.': 'Cochinita gringa with cheese.',
    'Gringa de chicharrón con queso.': 'Pork crackling gringa with cheese.',

    // Adiciones
    'Nuestros nachos especiales con queso, jalapeños y tu elección de carne.': 'Our special nachos with cheese, jalapeños and your choice of meat.',
    'Totopos con guacamole': 'Tortilla chips with guacamole',
    'Crujientes totopos acompañados de nuestro guacamole fresco y casero.': 'Crunchy tortilla chips with our fresh homemade guacamole.',
    'Totopos': 'Tortilla chips',
    'Bolsa de crujientes totopos de maíz, perfectos para acompañar.': 'Bag of crunchy corn tortilla chips, perfect on the side.',
    'Porción extra de nuestro delicioso guacamole fresco.': 'Extra portion of our delicious fresh guacamole.',
    'Frijol negro': 'Black beans',
    'Porción de frijoles negros refritos, cremosos y llenos de sabor.': 'Portion of creamy, flavorful refried black beans.',
    'Paquete de tortillas (20 unidades)': 'Tortilla pack (20 units)',
    'Un paquete de tortillas de maíz frescas para preparar tus propios tacos en casa.': 'A pack of fresh corn tortillas to make your own tacos at home.',

    // Cerveza y bebidas
    'Cerveza ligera y refrescante, ideal para acompañar tus tacos.': 'Light and refreshing beer, ideal with your tacos.',
    'Cerveza clásica de cuerpo ligero en presentación mini.': 'Classic light-bodied beer in a mini bottle.',
    'Cerveza dorada premium, suave y equilibrada.': 'Premium golden beer, smooth and balanced.',
    'Cerveza lager europea con un sabor distintivo y refrescante.': 'European lager with a distinctive and refreshing taste.',
    'Disfruta el sabor de Corona sin alcohol, refrescante y ligera.': 'Enjoy the taste of Corona without alcohol, refreshing and light.',
    'Agua Con/Sin gas': 'Sparkling/Still Water',
    'Refrescante agua mineral para hidratarte.': 'Refreshing mineral water to hydrate you.',
    'Gaseosa': 'Soda',
    'Variedad de gaseosas para acompañar tu comida.': 'A variety of sodas to go with your meal.',
    'Té frío refrescante con diferentes sabores.': 'Refreshing iced tea in different flavors.',
    'Bebida tradicional de arroz con canela, dulce y refrescante.': 'Traditional rice drink with cinnamon, sweet and refreshing.',
    'Jamaica': 'Hibiscus',
    'Bebida natural de flor de Jamaica, un sabor único y vibrante.': 'Natural hibiscus flower drink, a unique and vibrant flavor.',
    'Piña yerbabuena': 'Pineapple and mint',
    'Refrescante combinación de piña y hierbabuena.': 'Refreshing combination of pineapple and mint.',
    'Tamarindo': 'Tamarind',
    'Bebida exótica y agridulce de tamarindo.': 'Exotic and sweet-sour tamarind drink.',
    'Limonada de panela': 'Panela lemonade',
    'La clásica limonada colombiana con el toque dulce de la panela.': 'The classic Colombian lemonade with the sweet touch of panela.',

    // Destilados y mezclas
    'Mezcal 400 conejos Botella': 'Mezcal 400 Conejos, bottle',
    'Botella de mezcal 400 Conejos, ideal para compartir y disfrutar.': 'Bottle of 400 Conejos mezcal, perfect for sharing and enjoying.',
    'Mezcal 400 conejos Trago': 'Mezcal 400 Conejos, shot',
    'Un trago de mezcal 400 Conejos para saborear su carácter ahumado.': 'A shot of 400 Conejos mezcal to savor its smoky character.',
    'Tequila 1800 Reposado Botella': 'Tequila 1800 Reposado, bottle',
    'Botella de tequila 1800 Reposado, suave y con notas de agave.': 'Bottle of 1800 Reposado tequila, smooth with agave notes.',
    'Tequila 1800 Reposado Trago': 'Tequila 1800 Reposado, shot',
    'Un trago de tequila 1800 Reposado, perfecto para degustar.': 'A shot of 1800 Reposado tequila, perfect for tasting.',
    'Tequila Dobel Diamante Botella': 'Tequila Dobel Diamante, bottle',
    'Botella de tequila Dobel Diamante, ideal para los amantes del buen tequila.': 'Bottle of Dobel Diamante tequila, perfect for tequila lovers.',
    'Tequila Dobel Diamante Trago': 'Tequila Dobel Diamante, shot',
    'Un trago de tequila Dobel Diamante, una experiencia premium.': 'A shot of Dobel Diamante tequila, a premium experience.',
    'Antioqueño Media': 'Antioqueño, half bottle',
    'Media botella de aguardiente Antioqueño, el sabor de Colombia.': 'Half bottle of Antioqueño aguardiente, the taste of Colombia.',
    'Tequila Jose Cuervo Botella': 'Tequila Jose Cuervo, bottle',
    'Botella de tequila Jose Cuervo, un clásico para cualquier celebración.': 'Bottle of Jose Cuervo tequila, a classic for any celebration.',
    'Tequila Jose Cuervo Media': 'Tequila Jose Cuervo, half bottle',
    'Media botella de tequila Jose Cuervo, la opción ideal para un grupo pequeño.': 'Half bottle of Jose Cuervo tequila, the ideal option for a small group.',
    'Tequila Jose Cuervo Trago': 'Tequila Jose Cuervo, shot',
    'Un trago de tequila Jose Cuervo, el toque mexicano que necesitas.': 'A shot of Jose Cuervo tequila, the Mexican touch you need.',
    'Clásico cóctel de tequila con limón y un borde de sal, fresco y vibrante.': 'Classic tequila cocktail with lime and a salted rim, fresh and vibrant.',
    'Paloma cóctel': 'Paloma cocktail',
    'Refrescante cóctel de tequila con refresco de toronja y un toque de limón.': 'Refreshing tequila cocktail with grapefruit soda and a touch of lime.',
    'Todos nuestros precios incluyen INC del 8%.': 'All our prices include the 8% consumption tax (INC).',
    'EL EXCESO DE ALCOHOL ES PERJUDICIAL PARA LA SALUD y PROHÍBASE EL EXPENDIO DE BEBIDAS EMBRIAGANTES A MENORES DE EDAD.': 'EXCESSIVE ALCOHOL IS HARMFUL TO HEALTH and THE SALE OF ALCOHOLIC BEVERAGES TO MINORS IS PROHIBITED.',

    // Ubicaciones y contacto
    'Nuestras Ubicaciones': 'Our Locations',
    'Ver en Mapa': 'View on Map',
    'Contáctanos': 'Contact Us',
    '¿Tienes preguntas, comentarios o quieres hacer una reserva especial? ¡Escríbenos!': 'Have questions, comments or want to make a special reservation? Write to us!',
    'Tu Nombre': 'Your Name',
    'Tu Email': 'Your Email',
    'Tu número celular': 'Your Phone Number',
    'Tu Mensaje': 'Your Message',
    'Enviar Mensaje': 'Send Message',
    '¡Gracias! Recibimos tu mensaje y te responderemos pronto.': 'Thank you! We received your message and will reply soon.',
    'No pudimos enviar tu mensaje. Revisa tus datos o': 'We could not send your message. Check your details or',
    'envíalo por WhatsApp': 'send it on WhatsApp'
};

// Los horarios se traducen por partes: "Lun a Jue 11:30 AM..." -> "Mon to Thu 11:30 AM..."
const HOURS_EN = {
    Lun: 'Mon', Mar: 'Tue', Mié: 'Wed', Jue: 'Thu', Vie: 'Fri', Sáb: 'Sat', Dom: 'Sun',
    Fest: 'Holidays', Cerrado: 'Closed', a: 'to', y: 'and'
};

function toEnglish(text, isHours) {
    if (isHours) {
        return text.split(' ').map(word => HOURS_EN[word] || word).join(' ');
    }
    return EN[text] || text;
}

function setupLanguage() {
    const select = document.getElementById('language-select');

    // Guarda el texto original de la página para poder volver al español sin recargar
    const originals = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: node => node.data.trim() && !node.parentElement.closest('script, select')
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT
    });
    while (walker.nextNode()) {
        const node = walker.currentNode;
        originals.push({ node, text: node.data, isHours: node.parentElement.matches('.hours') });
    }

    const apply = language => {
        document.documentElement.lang = language;
        originals.forEach(({ node, text, isHours }) => {
            const trimmed = text.trim();
            node.data = language === 'en'
                ? text.replace(trimmed, () => toEnglish(trimmed, isHours))
                : text;
        });
    };

    select.addEventListener('change', () => apply(select.value));
    // Algunos navegadores recuerdan la opción elegida al recargar
    if (select.value !== 'es') apply(select.value);
}

function setupMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.nav-links');

    const setOpen = open => {
        links.classList.toggle('active', open);
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => setOpen(!links.classList.contains('active')));
    links.addEventListener('click', e => {
        if (e.target.closest('a')) setOpen(false);
    });
    links.addEventListener('change', () => setOpen(false));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && links.classList.contains('active')) {
            setOpen(false);
            toggle.focus();
        }
    });
}

// Marca en la barra la categoría que se está viendo
function setupCategoryBar() {
    const bar = document.querySelector('.category-bar ul');
    const links = [...bar.querySelectorAll('a')];
    const categories = links.map(link => document.querySelector(link.getAttribute('href')));
    let current = -1;

    const update = () => {
        const limit = bar.getBoundingClientRect().bottom + 60;
        let index = 0;
        categories.forEach((category, i) => {
            if (category.getBoundingClientRect().top <= limit) index = i;
        });
        if (index === current) return;
        current = index;

        links.forEach((link, i) => {
            link.classList.toggle('active', i === index);
            if (i === index) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
        const link = links[index];
        bar.scrollLeft = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

function setupContactForm() {
    const form = document.querySelector('.contact-form');

    const button = form.querySelector('button[type="submit"]');
    const success = form.querySelector('.form-success');
    const failure = form.querySelector('.form-error');

    form.addEventListener('submit', async e => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(form));
        success.hidden = true;
        failure.hidden = true;
        button.disabled = true;

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error(`Error ${response.status}`);
            form.reset();
            success.hidden = false;
        } catch {
            // El mensaje queda en el formulario y se ofrece enviarlo por WhatsApp
            const text = [
                `Hola, soy ${data.nombre}.`,
                data.mensaje,
                `Email: ${data.email}`,
                `Celular: ${data.celular}`
            ].join('\n');
            failure.querySelector('a').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
            failure.hidden = false;
        } finally {
            button.disabled = false;
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupLanguage();
    setupMobileMenu();
    setupCategoryBar();
    setupContactForm();
});
