package com.chapter25.storage;

import com.chapter25.config.AppProperties;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.ObjectCannedACL;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.UUID;

@Service
public class ImageStorage {
    private static final Map<String, String> TYPES = Map.of(
            ".jpg", "image/jpeg",
            ".png", "image/png",
            ".gif", "image/gif",
            ".webp", "image/webp");

    private final AppProperties properties;

    public ImageStorage(AppProperties properties) {
        this.properties = properties;
    }

    public String store(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose an image first.");
        }
        if (file.getSize() > 8 * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "That image is larger than 8MB.");
        }
        byte[] bytes = file.getBytes();
        String ext = sniff(bytes);
        String name = UUID.randomUUID() + ext;
        if ("s3".equalsIgnoreCase(properties.getStorage())
                && properties.getS3().getBucket() != null
                && !properties.getS3().getBucket().isBlank()) {
            return putS3(name, bytes, TYPES.get(ext));
        }
        Path dir = Path.of(properties.getUploadDir()).toAbsolutePath().normalize();
        Files.createDirectories(dir);
        Files.write(dir.resolve(name), bytes);
        return "/uploads/" + name;
    }

    private String putS3(String name, byte[] bytes, String contentType) {
        String region = properties.getS3().getRegion();
        String bucket = properties.getS3().getBucket();
        String key = "chapter25/" + name;
        try (S3Client client = S3Client.builder()
                .region(Region.of(region))
                .credentialsProvider(DefaultCredentialsProvider.create())
                .build()) {
            PutObjectRequest.Builder request = PutObjectRequest.builder()
                    .bucket(bucket)
                    .key(key)
                    .contentType(contentType);
            if (properties.getS3().isPublicAcl()) {
                request.acl(ObjectCannedACL.PUBLIC_READ);
            }
            client.putObject(request.build(), RequestBody.fromBytes(bytes));
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "The photograph could not be stored.");
        }
        String base = properties.getS3().getPublicBaseUrl();
        if (base == null || base.isBlank()) {
            base = "https://" + bucket + ".s3." + region + ".amazonaws.com";
        }
        if (base.endsWith("/")) {
            base = base.substring(0, base.length() - 1);
        }
        return base + "/" + key;
    }

    private static String sniff(byte[] bytes) {
        if (bytes.length > 3 && (bytes[0] & 0xff) == 0xff && (bytes[1] & 0xff) == 0xd8 && (bytes[2] & 0xff) == 0xff) {
            return ".jpg";
        }
        if (bytes.length > 8 && bytes[0] == (byte) 0x89 && bytes[1] == 0x50 && bytes[2] == 0x4e && bytes[3] == 0x47) {
            return ".png";
        }
        if (bytes.length > 6 && bytes[0] == 'G' && bytes[1] == 'I' && bytes[2] == 'F') {
            return ".gif";
        }
        if (bytes.length > 12 && bytes[0] == 'R' && bytes[1] == 'I' && bytes[2] == 'F' && bytes[3] == 'F'
                && bytes[8] == 'W' && bytes[9] == 'E' && bytes[10] == 'B' && bytes[11] == 'P') {
            return ".webp";
        }
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use a JPEG, PNG, WEBP, or GIF.");
    }
}
