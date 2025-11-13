package br.com.pucpr.meownager.report.controller;

import br.com.pucpr.meownager.report.model.DonationReport;
import br.com.pucpr.meownager.report.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reports")
@Tag(name = "Reports", description = "Endpoints for managing reports")
public class ReportController {
    @Autowired
    private ReportService service;

    @GetMapping
    @Operation(summary = "Get all donation reports")
    public List<DonationReport> getAllReports() {
        return service.getAllReports();
    }

    @PostMapping
    @Operation(summary = "Create a new donation report")
    public DonationReport createReport(@RequestBody DonationReport report) {
        return service.createReport(report);
    }
}