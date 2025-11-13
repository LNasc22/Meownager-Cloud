package br.com.pucpr.meownager.report.service;

import br.com.pucpr.meownager.report.model.DonationReport;
import br.com.pucpr.meownager.report.repository.DonationReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {
    @Autowired
    private DonationReportRepository repository;

    public List<DonationReport> getAllReports() {
        return repository.findAll();
    }

    public DonationReport createReport(DonationReport report) {
        return repository.save(report);
    }
}