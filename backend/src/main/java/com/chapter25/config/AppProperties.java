package com.chapter25.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public class AppProperties {
    private String jwtSecret = "";
    private String adminUsername = "hareni";
    private String adminPassword = "";
    private String corsOrigins = "http://localhost:5194,http://127.0.0.1:5194";
    private String uploadDir = "./uploads";
    private String storage = "local";
    private final S3 s3 = new S3();

    public String getJwtSecret() { return jwtSecret; }
    public void setJwtSecret(String jwtSecret) { this.jwtSecret = jwtSecret; }
    public String getAdminUsername() { return adminUsername; }
    public void setAdminUsername(String adminUsername) { this.adminUsername = adminUsername; }
    public String getAdminPassword() { return adminPassword; }
    public void setAdminPassword(String adminPassword) { this.adminPassword = adminPassword; }
    public String getCorsOrigins() { return corsOrigins; }
    public void setCorsOrigins(String corsOrigins) { this.corsOrigins = corsOrigins; }
    public String getUploadDir() { return uploadDir; }
    public void setUploadDir(String uploadDir) { this.uploadDir = uploadDir; }
    public String getStorage() { return storage; }
    public void setStorage(String storage) { this.storage = storage; }
    public S3 getS3() { return s3; }

    public static class S3 {
        private String bucket = "";
        private String region = "us-east-1";
        private String publicBaseUrl = "";
        private boolean publicAcl = false;

        public String getBucket() { return bucket; }
        public void setBucket(String bucket) { this.bucket = bucket; }
        public String getRegion() { return region; }
        public void setRegion(String region) { this.region = region; }
        public String getPublicBaseUrl() { return publicBaseUrl; }
        public void setPublicBaseUrl(String publicBaseUrl) { this.publicBaseUrl = publicBaseUrl; }
        public boolean isPublicAcl() { return publicAcl; }
        public void setPublicAcl(boolean publicAcl) { this.publicAcl = publicAcl; }
    }
}
