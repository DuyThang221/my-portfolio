// --- Mobile Menu Toggle ---
const menuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// --- PokeAPI Fetch ---
// Chờ DOM load xong thì mới chạy script
document.addEventListener('DOMContentLoaded', () => {
    
    // Lấy các element của thẻ PokeAPI
    const pokeCard = document.getElementById('poke-project');
    const pokeName = document.getElementById('poke-name');
    const pokeImg = document.getElementById('poke-img');
    const pokeType = document.getElementById('poke-type');
    
    // Hàm gọi API
    async function fetchPikachu() {
        try {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
            if (!response.ok) {
                throw new Error('Không thể tải dữ liệu Pokemon');
            }
            const data = await response.json();
            
            // Cập nhật thông tin lên thẻ
            pokeName.textContent = data.name;
            pokeImg.src = data.sprites.front_default;
            pokeImg.alt = data.name;
            
            if(data.types.length > 0) {
                const typeName = data.types[0].type.name;
                pokeType.textContent = typeName;
                
                // Thêm màu sắc dựa trên type (ví dụ)
                if (typeName === 'electric') {
                    // Tên class .tag-yellow đã được định nghĩa trong style.css
                    pokeType.classList.add('tag-yellow');
                } else {
                    pokeType.classList.add('tag-gray');
                }
            }
            
            // Hiển thị thẻ lên
            pokeCard.classList.remove('hidden');

        } catch (error) {
            console.error('Lỗi khi gọi PokeAPI:', error);
            pokeName.textContent = "Lỗi tải dự án";
            pokeCard.classList.remove('hidden');
        }
    }
    
    // Gọi hàm
    fetchPikachu();
});

