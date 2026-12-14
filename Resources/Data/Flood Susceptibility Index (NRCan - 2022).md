---
Title: "Flood Susceptibility Index (FSI)"
Authors: "Natural Resources Canada"
Publisher: "Natural Resources Canada"
Year: "2022"
date: "2022"
Type: "Dataset"
Available from: "[geo.ca](https://geo.ca/flood-mapping/flood-map-gallery/flood-susceptibility-index)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:124c63e50fc316e1c05d622841c8c101ef9a69f2d8c1b187b8417d73d806eab9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Flood Susceptibility Index (NRCan - 2022).md
---
![[Flood Susceptibility Index (NRCan - 2022) - Cover.svg]]

A national map from Natural Resources Canada of how likely a given area is to be affected by flooding, at a 30 m cell size. In GEO.CA's description, the probabilities are based on patterns of historic flood events and determined by an ensemble machine learning model, and the map can be used at a national, provincial or regional scale as a guide for identifying areas for further investigation. The Open Government Portal published it on 2022-06-15 under the Open Government Licence – Canada, with a time period starting in 2015. The portal now lists it as archived and points to a newer collection, Flood Susceptibility Mapping.

## Flood susceptibility index
- The GEO.CA page (modified 2025-07-02) describes a national map showing how likely a given area is to be affected by flooding, with probabilities based on patterns of historic flood events and determined by an ensemble machine learning model.
- Use: "This map can be used on a national, provincial or regional scale. It can be used as a guide for identifying areas for further investigation."
- Resolution and the limit on its use, in the page's words: "The Flood Susceptibility Index Dataset has been processed and is available at a 30 m cell size. However, it is not recommended for use at the pixel or street level due to the uncertainty in the modelling process and the variability of results as discussed in Prediction and Classification of Flood Susceptibility Based on Historic Record in a Large, Diverse, and Data Sparse Country."
- The colours on the map show the probability of flooding for an area.
- For the methods, tests, models and datasets used, the page refers to *Accessing the impact of meteorological variables on machine learning flood susceptibility mapping*.

## Open Government Portal record
- Title: *Archived - Flood Susceptibility Index (FSI)*. The record says the dataset is archived and refers to *Collection – Flood Susceptibility Mapping* for the new release.
- It describes a national map of flood susceptibility or flood prone areas based on patterns of historic flood events as predicted by an ensemble machine learning model.
- It gives the same advice as the GEO.CA page: recommended for national, provincial or regional use, and, while processed and available at 30 m cell size, "not recommended for use at the pixel or street level, given the uncertainty in the modelling process and the variability of results".
- Organisation: Natural Resources Canada. Licence: Open Government Licence – Canada. Published 2022-06-15; time period from 2015-01-01; update frequency irregular.
- Coverage: a bounding box from longitude −141.003 to −52.6174 and latitude 41.6755 to 83.1139.
- Resources listed: two GeoTIFFs (*Flood Susceptibility Index* and *Flood Susceptibility Class*, files `FS-national-2015-index.tif` and `FS-national-2015-class.tif`), a WMS and a WCS service, a web viewer in English and French, and the two papers below.

## Map layers
- The WMS service names two layers: *Flood Susceptibility Index 2015 National* and *Flood Susceptibility class 2015 National*.
- The index layer's legend is a continuous colour ramp from *Lowest* to *Highest*.
- The class layer's legend has six colour classes, labelled *Lowest* at one end and *Highest* at the other; the classes in between carry no labels.
- The service's own abstract gives the same scale advice and cites a paper then under review on SSRN (abstract 4133587) for it, and the Remote Sensing paper for the methods.

## Prediction and Classification of Flood Susceptibility Based on Historic Record in a Large, Diverse, and Data Sparse Country
- McGrath and Gohl (Natural Resources Canada), *Environmental Sciences Proceedings* 25(1), 18, 2023; the paper's data availability statement names this dataset.
- 1 Introduction
    - Flood hazard mapping in Canada is a provincial responsibility, so only the areas each province selects are mapped, leaving many communities and large areas without flood maps. The project set out to build a national flood susceptibility layer from national datasets with limited training data.
- 2 Materials and Methods
    - Historic flood events were used as labelled data in two classes, flooded and not flooded, split 70/30 into training and test sets.
    - Variable Selection using Random Forest (VSURF) chose the important datasets, refined by checks for multicollinearity (variance inflation factor and Pearson correlation).
    - The selected factors were run through several machine learning models from R's caret library, with [[Cross-Validation|k-fold cross-validation]] (K = 3) repeated over five resampling iterations.
    - Two approaches were compared: a single national model trained on all the data, and regional models mosaicked together.
    - The single model approach focused on [[Random Forest|random forest]]; an ensemble of further models was combined through a [[Generalized Linear Model|generalized linear model]].
    - Results were assessed with a [[Confusion Matrix|confusion matrix]] (accuracy, kappa, sensitivity, specificity, F1 score) and the ROC area under the curve ([[AUROC]]), and compared with a database of historic flood events.
    - The five study sites, all flooded in the past ten years: southern British Columbia, northern Alberta south of Lake Athabasca, and the Red River, Ottawa River and Saint John River in Manitoba, Ontario and New Brunswick.
- 3 Results
    - The national approach predicted better: 95.7% of the test points, 91.5% of the pixels in the training sites and 89.6% of the pixels across the country correctly predicted as flooded, against 65.5%, 80.6% and 75.6% for the regional approach.
    - Models give a value from 0 (no flooding) to 1 (flooding or wet pixels), multiplied by 100 to avoid storing decimals in the final dataset.
    - Applied across the country, support vector machine and [[Neural Network|neural network]] models performed poorly away from the training sites, while random forest and multivariate adaptive regression splines did better.
- 4 Conclusions
    - An ensemble model gave the best map when compared with historic flood maps, although its confusion-matrix statistics were not the best (accuracy and ROC-AUC 0.89, kappa 0.78).
    - The dataset is described as the first continuous national picture of flood susceptibility in Canada, intended to support identifying and prioritising flood hazard mapping projects and flood awareness communication.

## Accessing the Impact of Meteorological Variables on Machine Learning Flood Susceptibility Mapping
- McGrath and Gohl, *Remote Sensing* 14(7), 1656, 2022; the paper GEO.CA and the portal cite for the methods, tests, models and datasets behind the layer.
- 2.1 Exploratory Variables
    - 28 variables in three groups: hydro-geomorphological only (terrain, lithology, land use, hydrography); the same plus annual average precipitation and temperature; and the same plus climate variables for short intense rainfall, snow accumulation and seasonal temperature.
    - The digital terrain model combines the High Resolution Digital Elevation Model (1 to 2 m) where available with the Canadian Digital Elevation Model, resampled to 30 m; land cover is the 2015 Land Cover of Canada at 30 m; climate inputs are the 1981–2010 Canadian Climate Normals interpolated from stations.
- 2.2 Training Data
    - Training data came from historic flood events: flood polygons captured by Natural Resources Canada from satellite imagery since 2011, enriched by provincial historic flood mapping since the 1970s from the National Flood Hazard Data Layer.
    - "Wet" points lie inside a flood extent but not on permanent lakes or rivers; "dry" points lie outside. About 10,000 labelled points were drawn across the study areas, in roughly equal numbers.
    - All datasets were projected to Canada Atlas Lambert (EPSG:3979) with a 30 m by 30 m cell size.
- 5 Discussion
    - The training floods range mainly from 2011 to 2020, with a few from the 1970s and 1980s; the inputs mix time periods and resolutions, which the authors say may influence the results.

## Sources
- [Flood susceptibility index (GEO.CA, Natural Resources Canada)](https://geo.ca/flood-mapping/flood-map-gallery/flood-susceptibility-index) — the dataset's page, read 2026-12-14 (sha256 b0eb39b39106ceb0ec4884ecda0c791d8b85149aa09e074b9c6fa8e3ca437c41, date modified 2025-07-02): the description, the scale advice and the street-level limitation quoted above, and the two papers it cites
- [Archived - Flood Susceptibility Index (FSI) (Open Government Portal)](https://open.canada.ca/data/en/dataset/df106e11-4cee-425d-bd38-7e51ac674128) — the dataset record, read 2026-12-14 through the portal's API (sha256 of the JSON response fc6753ff0ff288b760a62425e880e45b34cbc752629307dc1dd1337eacec09ec): title, archive notice, description, licence, publication date, time period, bounding box and resources
- [Collection - Flood Susceptibility Mapping (Open Government Portal)](https://open.canada.ca/data/en/dataset/1074f781-85d3-4c86-86cb-fd1c339197dc) — the successor collection the archived record points to, read 2026-12-14 (sha256 of the JSON response bbbd1448c5bedb04219416600eb91af589cdb0e6615528a4c8ab631cf0cb35e5): its name only
- [Flood Susceptibility WMS capabilities (Natural Resources Canada)](https://datacube.services.geo.ca/web/flood-susceptibility.xml?request=GetCapabilities&service=WMS&version=1.3.0) — read 2026-12-14 (sha256 bb1b57026668da986120834c8638aa50789529ceda5e45b7b0f6967f56baae0d): layer names and abstract; the two legend images it links (index fcea1ff576f40db644dbfcc42e1361637983710b7db37622d818f3713d94f1c7, class a295cfa20c404d24c9e6e91950badf92d1ce4ed612a1a301ea9184af1456c0f9) for the scale and the six classes
- [McGrath and Gohl, Prediction and Classification of Flood Susceptibility Based on Historic Record in a Large, Diverse, and Data Sparse Country (Environ. Sci. Proc., 2023)](https://www.mdpi.com/2673-4931/25/1/18) — the article's HTML, read 2026-12-14 (sha256 0ed16bc1e352b98eb5f3adde83d300d72eef34148fe6c6ccae7cc0bc1bcb81b7): sections 1–4; its tables and figures are images and were not read beyond their captions
- [McGrath and Gohl, Accessing the Impact of Meteorological Variables on Machine Learning Flood Susceptibility Mapping (Remote Sensing, 2022)](https://doi.org/10.3390/rs14071656) — the article's HTML, read 2026-12-14 (sha256 6dfd06a5b72014e53cb37d101db0a641b821e247615b11a4f483c10622188148): sections 2.1, 2.2 and 5; the GEOSCAN copy the portal also lists (record 329493) could not be fetched
