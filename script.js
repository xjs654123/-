const { createApp } = Vue;

createApp({
    data() {
        return {
            selectedCategory: 'tech',
            selectedCompany: null,
            showAddCompanyModal: false,
            showAddCategoryModal: false,
            showDeleteModal: false,
            showEditMode: false,
            logoPreview: null,
            editingCompany: null,
            companyToDelete: null,
            defaultCategories: [
                { id: 'tech', name: '科技' },
                { id: 'food', name: '食品' },
                { id: 'finance', name: '金融' },
                { id: 'retail', name: '零售' }
            ],
            defaultCompanies: [
                {
                    id: 1,
                    name: '华为技术有限公司',
                    tagline: '构建万物互联的智能世界',
                    categoryId: 'tech',
                    founded: '1987年',
                    location: '中国深圳',
                    business: '通信设备、智能手机、云计算、人工智能',
                    description: '华为是全球领先的ICT基础设施和智能终端提供商，致力于把数字世界带入每个人、每个家庭、每个组织，构建万物互联的智能世界。',
                    tags: ['5G', '人工智能', '云计算', '创新'],
                    logo: 'https://via.placeholder.com/200x200/667eea/ffffff?text=华为'
                },
                {
                    id: 2,
                    name: '腾讯科技',
                    tagline: '用户为本，科技向善',
                    categoryId: 'tech',
                    founded: '1998年',
                    location: '中国深圳',
                    business: '社交、游戏、云计算、金融科技',
                    description: '腾讯是一家世界领先的互联网科技公司，通过通信与社交、数字内容、金融科技及企业服务等多元化业务，为用户和合作伙伴创造价值。',
                    tags: ['社交', '游戏', '云计算', 'AI'],
                    logo: 'https://via.placeholder.com/200x200/48bb78/ffffff?text=腾讯'
                },
                {
                    id: 3,
                    name: '阿里巴巴集团',
                    tagline: '让天下没有难做的生意',
                    categoryId: 'tech',
                    founded: '1999年',
                    location: '中国杭州',
                    business: '电商、云计算、金融科技、物流',
                    description: '阿里巴巴是全球领先的数字经济平台，为商家、品牌及其他企业提供基本的互联网基础设施以及营销平台，让其可借助互联网的力量与用户互动。',
                    tags: ['电商', '云计算', '金融科技', '物流'],
                    logo: 'https://via.placeholder.com/200x200/ed8936/ffffff?text=阿里'
                },
                {
                    id: 4,
                    name: '农夫山泉',
                    tagline: '大自然的搬运工',
                    categoryId: 'food',
                    founded: '1996年',
                    location: '中国杭州',
                    business: '饮用水、饮料生产销售',
                    description: '农夫山泉是中国领先的饮料生产企业，专注于研发、生产和销售高品质的饮用水和饮料产品，致力于为消费者提供健康、天然的饮品。',
                    tags: ['饮用水', '天然', '健康', '品质'],
                    logo: 'https://via.placeholder.com/200x200/4299e1/ffffff?text=农夫山泉'
                },
                {
                    id: 5,
                    name: '康师傅控股',
                    tagline: '美味生活，康师傅相伴',
                    categoryId: 'food',
                    founded: '1992年',
                    location: '中国天津',
                    business: '方便食品、饮料生产销售',
                    description: '康师傅是中国知名的食品饮料生产企业，主要生产和销售方便面、饮品、糕饼等产品，致力于为消费者提供美味便捷的食品。',
                    tags: ['方便面', '饮料', '快餐', '品牌'],
                    logo: 'https://via.placeholder.com/200x200/e53e3e/ffffff?text=康师傅'
                },
                {
                    id: 6,
                    name: '茅台集团',
                    tagline: '酿造高品位的生活',
                    categoryId: 'food',
                    founded: '1951年',
                    location: '中国贵州茅台',
                    business: '白酒生产销售',
                    description: '茅台是中国著名的白酒生产企业，以生产茅台酒而闻名，是中国白酒行业的领军企业，产品远销海内外。',
                    tags: ['白酒', '高端', '传统', '国酒'],
                    logo: 'https://via.placeholder.com/200x200/9f7aea/ffffff?text=茅台'
                },
                {
                    id: 7,
                    name: '中国平安',
                    tagline: '专业创造价值',
                    categoryId: 'finance',
                    founded: '1988年',
                    location: '中国深圳',
                    business: '保险、银行、投资',
                    description: '中国平安是中国第一家股份制保险企业，已发展成为金融保险、银行、投资等金融业务为一体的整合、紧密、多元的综合金融服务集团。',
                    tags: ['保险', '银行', '投资', '综合金融'],
                    logo: 'https://via.placeholder.com/200x200/38b2ac/ffffff?text=平安'
                },
                {
                    id: 8,
                    name: '招商银行',
                    tagline: '因您而变',
                    categoryId: 'finance',
                    founded: '1987年',
                    location: '中国深圳',
                    business: '银行业务、金融服务',
                    description: '招商银行是中国领先的商业银行之一，以优质的客户服务和创新的金融产品著称，致力于成为中国最值得信赖的银行。',
                    tags: ['银行', '零售银行', '创新', '服务'],
                    logo: 'https://via.placeholder.com/200x200/f687b3/ffffff?text=招行'
                }
            ],
            categories: [],
            companies: [],
            newCompany: {
                name: '',
                tagline: '',
                categoryId: 'tech',
                founded: '',
                location: '',
                business: '',
                description: '',
                tagsInput: '',
                logo: ''
            },
            newCategory: {
                name: '',
                id: ''
            }
        };
    },
    mounted() {
        this.loadData();
    },
    computed: {
        currentCategoryName() {
            const category = this.categories.find(cat => cat.id === this.selectedCategory);
            return category ? category.name : '全部';
        },
        filteredCompanies() {
            return this.companies.filter(company => company.categoryId === this.selectedCategory);
        }
    },
    methods: {
        selectCategory(categoryId) {
            this.selectedCategory = categoryId;
        },
        selectCompany(company) {
            this.selectedCompany = company;
        },
        closeCompanyDetail() {
            this.selectedCompany = null;
        },
        closeCompanyModal() {
            this.showAddCompanyModal = false;
            this.resetNewCompany();
            this.editingCompany = null;
            this.logoPreview = null;
        },
        editCompany(company) {
            this.editingCompany = company;
            this.newCompany = {
                name: company.name,
                tagline: company.tagline,
                categoryId: company.categoryId,
                founded: company.founded,
                location: company.location,
                business: company.business,
                description: company.description,
                tagsInput: company.tags.join(', '),
                logo: company.logo
            };
            this.logoPreview = company.logo;
            this.showAddCompanyModal = true;
        },
        updateCompany() {
            const index = this.companies.findIndex(c => c.id === this.editingCompany.id);
            if (index !== -1) {
                const tags = this.newCompany.tagsInput
                    .split(',')
                    .map(tag => tag.trim())
                    .filter(tag => tag.length > 0);

                this.companies[index] = {
                    ...this.companies[index],
                    name: this.newCompany.name,
                    tagline: this.newCompany.tagline,
                    categoryId: this.newCompany.categoryId,
                    founded: this.newCompany.founded,
                    location: this.newCompany.location,
                    business: this.newCompany.business,
                    description: this.newCompany.description,
                    tags: tags.length > 0 ? tags : ['公司'],
                    logo: this.newCompany.logo
                };
            }
            
            this.closeCompanyModal();
            this.selectedCategory = this.companies[index].categoryId;
        },
        deleteCompany(companyId) {
            const company = this.companies.find(c => c.id === companyId);
            this.companyToDelete = company;
            this.showDeleteModal = true;
        },
        confirmDelete() {
            if (this.companyToDelete) {
                this.companies = this.companies.filter(c => c.id !== this.companyToDelete.id);
                this.showDeleteModal = false;
                this.companyToDelete = null;
            }
        },
        addCompany() {
            const tags = this.newCompany.tagsInput
                .split(',')
                .map(tag => tag.trim())
                .filter(tag => tag.length > 0);

            const company = {
                id: this.companies.length + 1,
                name: this.newCompany.name,
                tagline: this.newCompany.tagline,
                categoryId: this.newCompany.categoryId,
                founded: this.newCompany.founded,
                location: this.newCompany.location,
                business: this.newCompany.business,
                description: this.newCompany.description,
                tags: tags.length > 0 ? tags : ['新公司'],
                logo: this.newCompany.logo || 'https://via.placeholder.com/200x200/cccccc/ffffff?text=Logo'
            };

            this.companies.push(company);
            this.resetNewCompany();
            this.showAddCompanyModal = false;
            
            // 自动切换到新添加公司的分类
            this.selectedCategory = company.categoryId;
        },
        resetNewCompany() {
            this.newCompany = {
                name: '',
                tagline: '',
                categoryId: 'tech',
                founded: '',
                location: '',
                business: '',
                description: '',
                tagsInput: '',
                logo: ''
            };
        },
        handleLogoUpload(event) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.logoPreview = e.target.result;
                    this.newCompany.logo = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        },
        removeLogo() {
            this.logoPreview = null;
            this.newCompany.logo = '';
            this.$refs.logoInput.value = '';
        },
        addCategory() {
            // 检查ID是否已存在
            if (this.categories.some(cat => cat.id === this.newCategory.id)) {
                alert('该分类ID已存在，请使用其他ID');
                return;
            }

            const category = {
                id: this.newCategory.id,
                name: this.newCategory.name
            };

            this.categories.push(category);
            this.resetNewCategory();
            this.showAddCategoryModal = false;
            
            // 自动切换到新添加的分类
            this.selectedCategory = category.id;
        },
        resetNewCategory() {
            this.newCategory = {
                name: '',
                id: ''
            };
        },
        // 数据持久化方法
        loadData() {
            // 加载分类数据
            const savedCategories = localStorage.getItem('companyCategories');
            if (savedCategories) {
                this.categories = JSON.parse(savedCategories);
            } else {
                this.categories = [...this.defaultCategories];
                this.saveCategories();
            }

            // 加载公司数据
            const savedCompanies = localStorage.getItem('companyData');
            if (savedCompanies) {
                this.companies = JSON.parse(savedCompanies);
            } else {
                this.companies = [...this.defaultCompanies];
                this.saveCompanies();
            }
        },
        saveCategories() {
            localStorage.setItem('companyCategories', JSON.stringify(this.categories));
        },
        saveCompanies() {
            localStorage.setItem('companyData', JSON.stringify(this.companies));
        },
        clearAllData() {
            if (confirm('确定要清除所有数据吗？这将恢复到默认数据。')) {
                localStorage.removeItem('companyCategories');
                localStorage.removeItem('companyData');
                this.loadData();
            }
        }
    },
    watch: {
        categories: {
            handler() {
                this.saveCategories();
            },
            deep: true
        },
        companies: {
            handler() {
                this.saveCompanies();
            },
            deep: true
        }
    }
}).mount('#app');