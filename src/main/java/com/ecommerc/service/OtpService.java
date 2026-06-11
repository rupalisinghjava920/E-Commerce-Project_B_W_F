package com.ecommerc.service;

import com.ecommerc.entity.OtpEntity;
import com.ecommerc.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OtpService {

    @Autowired
    private OtpRepository repo;

    public void generateOtp(String email, String otp) {

        OtpEntity obj = new OtpEntity();
        obj.setEmail(email);
        obj.setOtp(otp);
        obj.setExpiryTime(System.currentTimeMillis() + 5 * 60 * 1000);
        obj.setUsed(false);

        repo.save(obj);
    }


    public boolean verifyOtp(String email, String otp) {

        OtpEntity data = repo.findTopByEmailOrderByIdDesc(email)
                .orElse(null);

        if (data == null) return false;

        if (data.isUsed()) return false;

        if (System.currentTimeMillis() > data.getExpiryTime()) return false;

        if (!data.getOtp().equals(otp)) return false;

        data.setUsed(true);
        repo.save(data);

        return true;
    }

    // Check if verified
    public boolean isVerified(String email) {

        OtpEntity data = repo.findTopByEmailOrderByIdDesc(email)
                .orElse(null);

        if (data == null) return false;

        return data.isUsed(); // simple and correct
    }
}


