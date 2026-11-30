package com.chapter25;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:postgresql://localhost:5432/chapter25_test",
        "app.admin-username=hareni",
        "app.admin-password=test-password-123",
        "app.jwt-secret=0123456789abcdef0123456789abcdef",
        "app.upload-dir=${java.io.tmpdir}/chapter25-test-uploads"
})
class Chapter25ApplicationTests {
    @Autowired
    private MockMvc mvc;

    @Test
    void publicChapterIsOpenAndPrivateLetterIsClosed() throws Exception {
        mvc.perform(get("/api/public/goals"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.summary.total").value(25))
                .andExpect(jsonPath("$.summary.completed").value(0));

        mvc.perform(get("/api/public/experiments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].revenueAmount").doesNotExist())
                .andExpect(jsonPath("$[0].investmentAmount").doesNotExist());

        mvc.perform(get("/api/admin/letter")).andExpect(status().isUnauthorized());

        mvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"hareni\",\"password\":\"wrong-password\"}"))
                .andExpect(status().isUnauthorized());

        String body = mvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"hareni\",\"password\":\"test-password-123\"}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        String token = body.split("\"token\":\"")[1].split("\"")[0];
        mvc.perform(get("/api/admin/letter").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.releaseOnDate").value(false));
    }
}
