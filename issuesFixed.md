in 30 oct fixing issue user login/ logout related to jwt currently working on it
06 nov fixing issue related to user profile address saving and editing
25 nov deltete the product but the cart will not crash (just show product will be deleted)


cladnary 
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET

clod name = ddrig4wiy
api key = 222497592983281
secret = 1nQURGJj45BFijcltKAPDW7nItQ

2. Teeno projects update karne ki commands
Step 1: GitHub se latest code lao
cd /root/E-commerce
git pull origin main


Step 2: Backend update
cd Backend
npm install


pm2 restart E-commerce-Backend --update-env


Step 3: User React update
cd /root/E-commerce/User
npm install


pm2 restart ecommerce-user --update-env


Step 4: Admin React update
cd /root/E-commerce/Admin_panel
npm install


pm2 restart ecommerce-admin --update-env


Step 5: Save
pm2 save