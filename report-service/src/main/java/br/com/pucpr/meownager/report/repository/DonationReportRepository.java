package br.com.pucpr.meownager.report.repository;

import br.com.pucpr.meownager.report.model.DonationReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DonationReportRepository extends JpaRepository<DonationReport, Long> {
}