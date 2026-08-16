 ### Lệnh config git

- Config user name: 

    ```git config --global user.name "<tên>"```

- Config user email:

    ```git config --global user.email "<tên mail>"```

- Config branch default: 

    ```git config --global init.default Branch main```

### Kết nối với GitHub 

#### Local -> GitHub online 

1. Generate key

    ```ssh-keygen -t rsa -b 4096 -C"your_email@example.com" ```

2. Lấy nội dung SSH key

    ```cat~/.ssh/id_rsa.pub```

3. Truy cập: https://github.com/settings/ssh/new   để thêm ssh key

### Cài đặt playwright

```npm init playwright@latest```

### Các lệnh thao tác đưa code lên Github 

- Khởi tạo repo local: ```git init```

- Tạo repo GitHub và kết nối với local: ```git remote add origin <url>```

- Thêm code từ working directory -> staging: ```git add .```

- Commit code (staging -> repository): ```git commit -m"tên commit"```

- push code: ```git push origin main```